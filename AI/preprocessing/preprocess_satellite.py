"""
Sentinel-2 Multispectral Preprocessing & Atmospheric Normalization Utility.
Handles Bands B02 (Blue), B03 (Green), B04 (Red), B08 (Near-Infrared).
"""

import numpy as np

def normalize_reflectance(band_data, scale_factor=10000.0):
    """
    Normalizes Sentinel-2 L2A Top-of-Atmosphere/Bottom-of-Atmosphere DN values (0-10000)
    to surface reflectance [0.0, 1.0].
    Clips invalid negative or extreme specular reflections.
    """
    reflectance = band_data.astype(np.float32) / scale_factor
    return np.clip(reflectance, 0.0, 1.0)

def calculate_ndvi(red_band, nir_band, epsilon=1e-7):
    """
    Computes Normalized Difference Vegetation Index (NDVI).
    NDVI = (NIR - Red) / (NIR + Red)
    Healthy dense forest canopy typically exhibits NDVI > 0.60.
    """
    numerator = nir_band - red_band
    denominator = nir_band + red_band + epsilon
    ndvi = numerator / denominator
    return np.clip(ndvi, -1.0, 1.0)

def detect_clouds(blue_band, green_band, red_band, threshold=0.35):
    """
    Basic spectral cloud screener for optical bands where bright visible reflectance
    indicates cloud or cirrus contamination.
    """
    brightness = (blue_band + green_band + red_band) / 3.0
    cloud_mask = brightness > threshold
    return cloud_mask

def create_multispectral_tensor(b02, b03, b04, b08):
    """
    Combines 4 normalized 10m Sentinel-2 bands into a 4-channel tensor [4, H, W].
    Order:
      Channel 0: B02 (Blue)
      Channel 1: B03 (Green)
      Channel 2: B04 (Red)
      Channel 3: B08 (NIR)
    """
    norm_b02 = normalize_reflectance(b02)
    norm_b03 = normalize_reflectance(b03)
    norm_b04 = normalize_reflectance(b04)
    norm_b08 = normalize_reflectance(b08)
    return np.stack([norm_b02, norm_b03, norm_b04, norm_b08], axis=0)

def extract_patches(tensor, patch_size=256, stride=256):
    """
    Slices a large geospatial raster tensor [C, H, W] into non-overlapping or overlapping patches.
    """
    c, h, w = tensor.shape
    patches = []
    positions = []
    
    for y in range(0, h - patch_size + 1, stride):
        for x in range(0, w - patch_size + 1, stride):
            patch = tensor[:, y:y+patch_size, x:x+patch_size]
            patches.append(patch)
            positions.append((y, x))
            
    return patches, positions
