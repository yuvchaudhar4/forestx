// ForestWatch AI API Client Service
const API_BASE = '/api';

export async function fetchApi(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`;
  try {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      ...options,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.detail || `Request failed with status ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`API Error on ${endpoint}:`, error);
    throw error;
  }
}

export const ForestApi = {
  // Regions
  getRegions: () => fetchApi('/regions'),
  getRegionById: (id) => fetchApi(`/regions/${id}`),

  // Satellite Observations
  getSatelliteObservations: (regionId) => fetchApi(`/satellite/observations${regionId ? `?region_id=${regionId}` : ''}`),
  searchObservations: (params) => fetchApi('/satellite/search', {
    method: 'POST',
    body: JSON.stringify(params),
  }),

  // AI Segmentation
  runSegmentation: (params) => fetchApi('/analysis/segment', {
    method: 'POST',
    body: JSON.stringify(params),
  }),

  // Change Detection
  runChangeDetection: (params) => fetchApi('/analysis/change-detection', {
    method: 'POST',
    body: JSON.stringify(params),
  }),

  // Alerts
  getAlerts: (status) => fetchApi(`/alerts${status ? `?status=${status}` : ''}`),
  updateAlertStatus: (id, status, notes) => fetchApi(`/alerts/${id}`, {
    method: 'PATCH',
    body: JSON.stringify({ status, notes }),
  }),

  // Analytics & Dashboard
  getDashboardMetrics: () => fetchApi('/analytics/dashboard'),
  getHistoricalTrends: (regionId) => fetchApi(`/analytics/historical${regionId ? `?region_id=${regionId}` : ''}`),

  // Model Metadata & Metrics
  getModelStatus: () => fetchApi('/model/status'),
  getModelMetrics: () => fetchApi('/model/metrics'),

  // Reports
  getReports: () => fetchApi('/reports'),
  generateReport: (payload) => fetchApi('/reports/generate', {
    method: 'POST',
    body: JSON.stringify(payload),
  }),
};
