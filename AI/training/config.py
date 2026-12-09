"""
U-Net Training Configuration for ForestWatch AI.
"""

import os
import torch

class TrainingConfig:
    # Model architecture
    IN_CHANNELS = 4       # B02 (Blue), B03 (Green), B04 (Red), B08 (NIR)
    NUM_CLASSES = 1       # Forest vs Non-Forest binary mask
    BASE_FILTERS = 32
    PATCH_SIZE = 256
    
    # Hyperparameters
    EPOCHS = 10
    BATCH_SIZE = 4
    LEARNING_RATE = 1e-3
    WEIGHT_DECAY = 1e-4
    
    # Hardware acceleration
    DEVICE = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    
    # Paths
    DATASET_DIR = "AI/datasets"
    CHECKPOINT_DIR = "AI/trained_models"
    BEST_MODEL_PATH = os.path.join(CHECKPOINT_DIR, "unet_forest_best.pth")
    METRICS_LOG_PATH = os.path.join(CHECKPOINT_DIR, "training_metrics.json")
