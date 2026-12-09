"""
Multi-Temporal Change Detection & Deforestation Polygonization Pipeline.
Performs pairwise comparison between baseline observation T1 and target observation T2.
Isolates forest-to-non-forest transitions, rejects seasonal foliar shedding using NDVI delta,
and vectorizes verified loss clusters into standard GeoJSON Features.
"""

import numpy as np
import cv2
from shapely.geometry import Polygon, mapping
from AI.inference.predict import ForestPredictor
from AI.preprocessing.preprocess_satellite import calculate_ndvi

class ChangeDetectionPipeline:
    def __init__(self, predictor=None):
        self.predictor = predictor or ForestPredictor()

    def run_change_detection(
        self,
        t1_tensor,
        t2_tensor,
        center_coords=(12.824, 75.391),
        min_cluster_ha=0.5,
        confidence_thresh=0.75,
        ndvi_drop_thresh=0.15
    ):
        """
        Executes change detection on two [4, H, W] normalized Sentinel-2 observation tensors.
        center_coords: (lat, lng) of the bounding scene center for geographic referencing.
        """
        # 1. Forward inference on T1 and T2
        res_t1 = self.predictor.predict(t1_tensor)
        res_t2 = self.predictor.predict(t2_tensor)

        mask_t1 = res_t1["mask"]  # 1 = Forest, 0 = Non-Forest
        mask_t2 = res_t2["mask"]

        # 2. Raw Loss Mask: Forest in T1 AND Non-Forest in T2
        raw_loss_mask = ((mask_t1 == 1) & (mask_t2 == 0)).astype(np.uint8)

        # 3. Spectral Verification via NDVI Drop (rejects dry-season foliar shedding)
        # Tensor channel 2 is Red (B04), channel 3 is NIR (B08)
        ndvi_t1 = calculate_ndvi(t1_tensor[2], t1_tensor[3])
        ndvi_t2 = calculate_ndvi(t2_tensor[2], t2_tensor[3])
        ndvi_drop = ndvi_t1 - ndvi_t2

        # Filter loss mask: require significant spectral vegetation loss
        verified_loss_mask = raw_loss_mask & (ndvi_drop > ndvi_drop_thresh)

        # 4. Connected Component Analysis / Contour Vectorization
        # 1 pixel = 10m x 10m = 0.01 ha. Minimum pixels for min_cluster_ha = min_cluster_ha / 0.01
        min_pixels = int(min_cluster_ha / 0.01)

        num_labels, labels, stats, centroids = cv2.connectedComponentsWithStats(
            verified_loss_mask.astype(np.uint8), connectivity=8
        )

        filtered_loss_mask = np.zeros_like(verified_loss_mask)
        loss_features = []
        total_loss_pixels = 0

        # Geo-referencing helper (approximate degrees per 10m pixel)
        # 10m ~ 0.00009 degrees latitude, longitude adjusted by cos(lat)
        deg_lat_per_pixel = 0.00009
        deg_lng_per_pixel = 0.00009 / np.cos(np.radians(center_coords[0]))
        h, w = verified_loss_mask.shape
        origin_lat = center_coords[0] + (h / 2.0) * deg_lat_per_pixel
        origin_lng = center_coords[1] - (w / 2.0) * deg_lng_per_pixel

        cluster_idx = 1
        for label_id in range(1, num_labels):
            area_pixels = stats[label_id, cv2.CC_STAT_AREA]
            if area_pixels >= min_pixels:
                cluster_mask = (labels == label_id).astype(np.uint8)
                filtered_loss_mask |= cluster_mask
                total_loss_pixels += area_pixels

                cluster_ha = round(area_pixels * 0.01, 2)
                cluster_conf = float(np.mean(res_t1["probs"][cluster_mask == 1]))
                
                # Extract contour polygon for GeoJSON
                contours, _ = cv2.findContours(cluster_mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
                if contours:
                    c = contours[0]
                    if len(c) >= 3:
                        poly_coords = []
                        for pt in c:
                            px_x, px_y = pt[0][0], pt[0][1]
                            geo_lat = origin_lat - px_y * deg_lat_per_pixel
                            geo_lng = origin_lng + px_x * deg_lng_per_pixel
                            poly_coords.append([round(geo_lng, 5), round(geo_lat, 5)])
                        # Close polygon loop
                        if poly_coords[0] != poly_coords[-1]:
                            poly_coords.append(poly_coords[0])

                        feature = {
                            "type": "Feature",
                            "properties": {
                                "cluster_id": f"CLUS-{cluster_idx:03d}",
                                "loss_ha": cluster_ha,
                                "confidence": round(cluster_conf, 3),
                                "transition": "Forest Canopy -> Non-Forest / Cleared",
                                "ndvi_drop_mean": round(float(np.mean(ndvi_drop[cluster_mask == 1])), 3)
                            },
                            "geometry": {
                                "type": "Polygon",
                                "coordinates": [poly_coords]
                            }
                        }
                        loss_features.append(feature)
                        cluster_idx += 1

        total_loss_ha = round(total_loss_pixels * 0.01, 2)
        total_loss_km2 = round(total_loss_ha / 100.0, 4)
        avg_conf = float(np.mean(res_t1["probs"][filtered_loss_mask == 1])) if total_loss_pixels > 0 else 0.90

        geojson = {
            "type": "FeatureCollection",
            "metadata": {
                "algorithm": "U-Net Multi-Temporal Differencing",
                "sensor": "Sentinel-2 10m L2A",
                "clusters_detected": len(loss_features),
                "total_loss_ha": total_loss_ha,
                "confidence": round(avg_conf, 3)
            },
            "features": loss_features
        }

        return {
            "potential_loss_ha": total_loss_ha,
            "potential_loss_km2": total_loss_km2,
            "clusters_count": len(loss_features),
            "confidence_score": round(avg_conf, 4),
            "filtered_loss_mask": filtered_loss_mask,
            "geojson": geojson,
            "t1_coverage_pct": res_t1["forest_coverage_pct"],
            "t2_coverage_pct": res_t2["forest_coverage_pct"]
        }
