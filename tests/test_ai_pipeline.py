import pytest
import torch
import numpy as np
from AI.models.unet import ForestUNet
from AI.evaluation.metrics import calculate_iou, calculate_dice, calculate_precision_recall
from AI.preprocessing.preprocess_satellite import calculate_ndvi, normalize_reflectance
from AI.inference.predict import ForestPredictor
from AI.preprocessing.prepare_dataset import generate_realistic_satellite_scene
from backend.analysis.change_detection import ChangeDetectionPipeline

def test_unet_architecture():
    model = ForestUNet(in_channels=4, num_classes=1, base_filters=16)
    dummy_input = torch.randn(1, 4, 128, 128)
    logits = model(dummy_input)
    assert logits.shape == (1, 1, 128, 128)
    
    mask, probs = model.predict_mask(dummy_input)
    assert mask.shape == (1, 1, 128, 128)
    assert probs.min() >= 0.0 and probs.max() <= 1.0

def test_segmentation_metrics():
    # Perfect match test
    preds = torch.ones(1, 1, 32, 32)
    targets = torch.ones(1, 1, 32, 32)
    iou = calculate_iou(preds, targets)
    dice = calculate_dice(preds, targets)
    prec, rec = calculate_precision_recall(preds, targets)
    
    assert iou > 0.99
    assert dice > 0.99
    assert prec > 0.99
    assert rec > 0.99

def test_ndvi_calculation():
    # Green vegetation: high NIR (0.8), low Red (0.1) -> NDVI ~ 0.77
    red = np.array([[0.1]])
    nir = np.array([[0.8]])
    ndvi = calculate_ndvi(red, nir)
    assert ndvi[0, 0] > 0.70

    # Water / Soil: low NIR (0.1), high Red (0.3) -> NDVI < 0
    red_soil = np.array([[0.3]])
    nir_soil = np.array([[0.1]])
    ndvi_soil = calculate_ndvi(red_soil, nir_soil)
    assert ndvi_soil[0, 0] < 0.0

def test_change_detection_pipeline():
    predictor = ForestPredictor()
    pipeline = ChangeDetectionPipeline(predictor=predictor)

    # Use realistic Sentinel-2 multispectral scene generators for T1 and T2
    t1, _ = generate_realistic_satellite_scene(h=256, w=256, seed=42)
    t2 = t1.copy()

    # Inject clear deforestation disturbance in a 50x50 block:
    # Drop NIR (channel 3) to barren level (0.15) and increase Red (channel 2) to soil level (0.28)
    t2[3, 80:140, 80:140] = 0.15
    t2[2, 80:140, 80:140] = 0.28

    results = pipeline.run_change_detection(
        t1, t2, center_coords=(12.824, 75.391), min_cluster_ha=0.1
    )

    assert "potential_loss_ha" in results
    assert "geojson" in results
    assert results["geojson"]["type"] == "FeatureCollection"
    assert results["potential_loss_ha"] > 0
    assert len(results["geojson"]["features"]) >= 1
