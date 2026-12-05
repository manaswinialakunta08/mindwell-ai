const API_BASE_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

async function apiRequest(path, options = {}) {
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers,
    });
  } catch {
    throw new Error(
      'Unable to connect right now. Please try again in a moment.'
    );
  }

  let data = null;
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    data = await response.json();
  }

  if (!response.ok) {
    let message = `Request failed with status ${response.status}`;
    if (data?.detail) {
      if (Array.isArray(data.detail)) {
        message = data.detail
          .map((item) => {
            const loc = Array.isArray(item.loc) ? item.loc.slice(1).join('.') : '';
            return loc ? `${loc}: ${item.msg}` : item.msg;
          })
          .join('; ');
      } else if (typeof data.detail === 'string') {
        message = data.detail;
      }
    }
    const error = new Error(message);
    error.status = response.status;
    error.payload = data;
    throw error;
  }

  return data;
}

export const mindwellApi = {
  health: () => apiRequest('/api/health'),
  modelInfo: () => apiRequest('/api/model-info'),
  predict: (payload) =>
    apiRequest('/api/predict', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};
