"""
Geospatial Semantic Segmentation Evaluation Metrics.
Computes IoU (Jaccard Index), Dice Coefficient (F1-score), Precision, and Recall.
"""

import torch

def calculate_iou(preds, targets, threshold=0.5, smooth=1e-6):
    """
    Computes Intersection over Union (IoU) for binary segmentation.
    preds: float tensor [N, 1, H, W] of sigmoid probabilities or logits
    targets: float tensor [N, 1, H, W] of ground truth {0, 1}
    """
    if preds.shape != targets.shape:
        preds = preds.view_as(targets)
        
    binary_preds = (preds > threshold).float()
    intersection = (binary_preds * targets).sum(dim=(1, 2, 3))
    total = (binary_preds + targets).sum(dim=(1, 2, 3))
    union = total - intersection
    
    iou = (intersection + smooth) / (union + smooth)
    return iou.mean().item()

def calculate_dice(preds, targets, threshold=0.5, smooth=1e-6):
    """
    Computes Dice coefficient / F1 score: 2 * |A ∩ B| / (|A| + |B|)
    """
    if preds.shape != targets.shape:
        preds = preds.view_as(targets)

    binary_preds = (preds > threshold).float()
    intersection = (binary_preds * targets).sum(dim=(1, 2, 3))
    dice = (2.0 * intersection + smooth) / (binary_preds.sum(dim=(1, 2, 3)) + targets.sum(dim=(1, 2, 3)) + smooth)
    return dice.mean().item()

def calculate_precision_recall(preds, targets, threshold=0.5, smooth=1e-6):
    """
    Computes Precision = TP / (TP + FP) and Recall = TP / (TP + FN)
    """
    if preds.shape != targets.shape:
        preds = preds.view_as(targets)

    binary_preds = (preds > threshold).float()
    tp = (binary_preds * targets).sum(dim=(1, 2, 3))
    fp = (binary_preds * (1.0 - targets)).sum(dim=(1, 2, 3))
    fn = ((1.0 - binary_preds) * targets).sum(dim=(1, 2, 3))

    precision = (tp + smooth) / (tp + fp + smooth)
    recall = (tp + smooth) / (tp + fn + smooth)
    return precision.mean().item(), recall.mean().item()

class CombinedBceDiceLoss(torch.nn.Module):
    """
    Combined Binary Cross-Entropy with Logits and Soft Dice Loss.
    Addresses class imbalance in deforestation monitoring.
    """
    def __init__(self, bce_weight=0.5, dice_weight=0.5, smooth=1e-6):
        super().__init__()
        self.bce_weight = bce_weight
        self.dice_weight = dice_weight
        self.smooth = smooth
        self.bce = torch.nn.BCEWithLogitsLoss()

    def forward(self, logits, targets):
        bce_loss = self.bce(logits, targets)
        
        probs = torch.sigmoid(logits)
        intersection = (probs * targets).sum(dim=(1, 2, 3))
        cardinality = probs.sum(dim=(1, 2, 3)) + targets.sum(dim=(1, 2, 3))
        dice_loss = 1.0 - (2.0 * intersection + self.smooth) / (cardinality + self.smooth)
        
        return self.bce_weight * bce_loss + self.dice_weight * dice_loss.mean()
