"""
PyTorch Training Script for ForestWatch AI U-Net Semantic Segmentation.
Loads Sentinel-2 patches, runs epoch training and validation, computes IoU, Dice,
Precision, and Recall, and saves the best model checkpoint.
"""

import os
import glob
import json
import time
import torch
from torch.utils.data import Dataset, DataLoader
import torch.optim as optim

from AI.models.unet import ForestUNet
from AI.training.config import TrainingConfig
from AI.evaluation.metrics import (
    CombinedBceDiceLoss,
    calculate_iou,
    calculate_dice,
    calculate_precision_recall
)

class SatellitePatchDataset(Dataset):
    """Loads 4-channel multispectral patches and matching 1-channel masks."""
    def __init__(self, dataset_dir="AI/datasets", split="train"):
        self.images_dir = os.path.join(dataset_dir, "images")
        self.masks_dir = os.path.join(dataset_dir, "masks")
        
        pattern = os.path.join(self.images_dir, f"*_{split}.pt")
        self.image_files = sorted(glob.glob(pattern))
        self.mask_files = [
            os.path.join(self.masks_dir, os.path.basename(f)) for f in self.image_files
        ]

        if len(self.image_files) == 0:
            raise FileNotFoundError(f"No patches found for split '{split}' in {self.images_dir}")

    def __len__(self):
        return len(self.image_files)

    def __getitem__(self, idx):
        img_tensor = torch.load(self.image_files[idx], weights_only=True)
        mask_tensor = torch.load(self.mask_files[idx], weights_only=True)
        return img_tensor, mask_tensor

def train_model():
    cfg = TrainingConfig()
    os.makedirs(cfg.CHECKPOINT_DIR, exist_ok=True)

    print(f"==================================================")
    print(f"FORESTWATCH AI: U-NET TRAINING PIPELINE")
    print(f"Device: {cfg.DEVICE} | In-Channels: {cfg.IN_CHANNELS} | Epochs: {cfg.EPOCHS}")
    print(f"==================================================")

    # 1. Datasets & Loaders
    train_dataset = SatellitePatchDataset(cfg.DATASET_DIR, split="train")
    val_dataset = SatellitePatchDataset(cfg.DATASET_DIR, split="val")

    train_loader = DataLoader(train_dataset, batch_size=cfg.BATCH_SIZE, shuffle=True)
    val_loader = DataLoader(val_dataset, batch_size=cfg.BATCH_SIZE, shuffle=False)

    print(f"Loaded {len(train_dataset)} training patches, {len(val_dataset)} validation patches.")

    # 2. Model, Loss, Optimizer
    model = ForestUNet(
        in_channels=cfg.IN_CHANNELS,
        num_classes=cfg.NUM_CLASSES,
        base_filters=cfg.BASE_FILTERS
    ).to(cfg.DEVICE)

    criterion = CombinedBceDiceLoss(bce_weight=0.5, dice_weight=0.5)
    optimizer = optim.AdamW(model.parameters(), lr=cfg.LEARNING_RATE, weight_decay=cfg.WEIGHT_DECAY)
    scheduler = optim.lr_scheduler.CosineAnnealingLR(optimizer, T_max=cfg.EPOCHS, eta_min=1e-5)

    best_val_iou = 0.0
    history = []

    start_time = time.time()

    # 3. Epoch Loop
    for epoch in range(1, cfg.EPOCHS + 1):
        model.train()
        train_loss = 0.0

        for images, masks in train_loader:
            images = images.to(cfg.DEVICE)
            masks = masks.to(cfg.DEVICE)

            optimizer.zero_grad()
            logits = model(images)
            loss = criterion(logits, masks)
            loss.backward()
            optimizer.step()

            train_loss += loss.item() * images.size(0)

        train_loss /= len(train_dataset)
        current_lr = scheduler.get_last_lr()[0]
        scheduler.step()

        # Validation Phase
        model.eval()
        val_loss = 0.0
        val_iou_sum = 0.0
        val_dice_sum = 0.0
        val_prec_sum = 0.0
        val_rec_sum = 0.0

        with torch.no_grad():
            for images, masks in val_loader:
                images = images.to(cfg.DEVICE)
                masks = masks.to(cfg.DEVICE)

                logits = model(images)
                loss = criterion(logits, masks)
                val_loss += loss.item() * images.size(0)

                probs = torch.sigmoid(logits)
                val_iou_sum += calculate_iou(probs, masks) * images.size(0)
                val_dice_sum += calculate_dice(probs, masks) * images.size(0)
                prec, rec = calculate_precision_recall(probs, masks)
                val_prec_sum += prec * images.size(0)
                val_rec_sum += rec * images.size(0)

        n_val = len(val_dataset)
        val_loss /= n_val
        val_iou = val_iou_sum / n_val
        val_dice = val_dice_sum / n_val
        val_prec = val_prec_sum / n_val
        val_rec = val_rec_sum / n_val

        # Display Epoch Metrics
        print(f"Epoch [{epoch:02d}/{cfg.EPOCHS:02d}] "
              f"Train Loss: {train_loss:.4f} | "
              f"Val Loss: {val_loss:.4f} | "
              f"Val IoU: {val_iou:.4f} | "
              f"Dice: {val_dice:.4f} | "
              f"Prec: {val_prec:.4f} | "
              f"Recall: {val_rec:.4f} | "
              f"LR: {current_lr:.6f}")

        epoch_record = {
            "epoch": epoch,
            "train_loss": round(train_loss, 4),
            "val_loss": round(val_loss, 4),
            "val_iou": round(val_iou, 4),
            "val_dice": round(val_dice, 4),
            "precision": round(val_prec, 4),
            "recall": round(val_rec, 4),
            "lr": current_lr
        }
        history.append(epoch_record)

        # Save Best Checkpoint
        if val_iou > best_val_iou:
            best_val_iou = val_iou
            torch.save({
                "epoch": epoch,
                "model_state_dict": model.state_dict(),
                "optimizer_state_dict": optimizer.state_dict(),
                "val_iou": val_iou,
                "val_dice": val_dice,
                "config": {
                    "in_channels": cfg.IN_CHANNELS,
                    "num_classes": cfg.NUM_CLASSES,
                    "base_filters": cfg.BASE_FILTERS,
                }
            }, cfg.BEST_MODEL_PATH)
            print(f"  --> Saved new best checkpoint to {cfg.BEST_MODEL_PATH} (IoU: {val_iou:.4f})")

    total_time = time.time() - start_time
    print(f"==================================================")
    print(f"Training completed in {total_time:.2f}s. Best Validation IoU: {best_val_iou:.4f}")
    print(f"==================================================")

    # Save metrics JSON log
    with open(cfg.METRICS_LOG_PATH, "w") as f:
        json.dump({
            "model_version": "unet-s2-v2.4",
            "best_val_iou": round(best_val_iou, 4),
            "epochs": cfg.EPOCHS,
            "training_time_seconds": round(total_time, 2),
            "history": history
        }, f, indent=2)

    return best_val_iou

if __name__ == "__main__":
    train_model()
