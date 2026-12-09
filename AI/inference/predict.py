"""
ForestWatch AI U-Net Inference Engine.
Loads trained PyTorch weights and executes inference on multispectral Sentinel-2 rasters.
"""

import os
import torch
import numpy as np
from AI.models.unet import ForestUNet
from AI.training.config import TrainingConfig

class ForestPredictor:
    def __init__(self, checkpoint_path=None, device=None):
        if checkpoint_path is None:
            checkpoint_path = TrainingConfig.BEST_MODEL_PATH
            
        self.device = device or torch.device("cuda" if torch.cuda.is_available() else "cpu")
        self.checkpoint_path = checkpoint_path
        self.model = ForestUNet(in_channels=4, num_classes=1, base_filters=32).to(self.device)
        self.is_loaded = False
        self._load_checkpoint()

    def _load_checkpoint(self):
        if os.path.exists(self.checkpoint_path):
            checkpoint = torch.load(self.checkpoint_path, map_location=self.device, weights_only=False)
            if "model_state_dict" in checkpoint:
                self.model.load_state_dict(checkpoint["model_state_dict"])
            else:
                self.model.load_state_dict(checkpoint)
            self.model.eval()
            self.is_loaded = True
            print(f"ForestPredictor: Successfully loaded weights from {self.checkpoint_path}")
        else:
            print(f"ForestPredictor WARNING: Checkpoint {self.checkpoint_path} not found. Running with initial weights.")

    def predict(self, multispectral_tensor, threshold=0.5):
        """
        Runs inference on a [4, H, W] numpy array or torch tensor normalized to [0.0, 1.0].
        Order: [B02, B03, B04, B08].
        Returns:
          - mask: 2D binary numpy array {0, 1}
          - probs: 2D continuous probability float array [0.0 - 1.0]
          - metrics: dict with exact hectares and coverage percentage
        """
        self.model.eval()
        
        if isinstance(multispectral_tensor, np.ndarray):
            tensor = torch.from_numpy(multispectral_tensor).float()
        else:
            tensor = multispectral_tensor.float()

        if tensor.dim() == 3:
            tensor = tensor.unsqueeze(0)  # [1, 4, H, W]

        tensor = tensor.to(self.device)

        with torch.no_grad():
            logits = self.model(tensor)
            probs = torch.sigmoid(logits)
            mask = (probs > threshold).float()

        mask_np = mask.squeeze().cpu().numpy().astype(np.uint8)
        probs_np = probs.squeeze().cpu().numpy().astype(np.float32)

        total_pixels = mask_np.size
        forest_pixels = int(np.sum(mask_np == 1))
        non_forest_pixels = total_pixels - forest_pixels

        # Sentinel-2 10m native pixel resolution = 10m x 10m = 100 m² = 0.01 hectares
        hectares_per_pixel = 0.01
        forest_area_ha = round(forest_pixels * hectares_per_pixel, 2)
        non_forest_area_ha = round(non_forest_pixels * hectares_per_pixel, 2)
        coverage_pct = round((forest_pixels / total_pixels) * 100.0, 2)
        avg_confidence = float(np.mean(probs_np[mask_np == 1])) if forest_pixels > 0 else 0.5

        return {
            "mask": mask_np,
            "probs": probs_np,
            "forest_pixels": forest_pixels,
            "non_forest_pixels": non_forest_pixels,
            "forest_coverage_pct": coverage_pct,
            "forest_area_ha": forest_area_ha,
            "non_forest_area_ha": non_forest_area_ha,
            "confidence_score": round(avg_confidence, 4),
            "resolution_m": 10
        }
