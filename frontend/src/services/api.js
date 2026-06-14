const BASE_URL = 'http://localhost:8080/api';

const request = async (endpoint, options = {}) => {
  const token = localStorage.getItem('token');
  const headers = { ...options.headers };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  // Auto-set Content-Type to application/json unless body is FormData (e.g. file uploads)
  if (options.body && !(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
    options.body = JSON.stringify(options.body);
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let errorData = {};
    try {
      errorData = await response.json();
    } catch (e) {
      // response is not json
    }
    const errorMessage = errorData.error || errorData.message || `API Error: ${response.status} ${response.statusText}`;
    throw new Error(errorMessage);
  }

  // Return empty object for empty responses
  if (response.status === 204) {
    return {};
  }

  try {
    return await response.json();
  } catch (e) {
    return {};
  }
};

export const api = {
  get: (endpoint, headers) => request(endpoint, { method: 'GET', headers }),
  post: (endpoint, body, headers) => request(endpoint, { method: 'POST', body, headers }),
  put: (endpoint, body, headers) => request(endpoint, { method: 'PUT', body, headers }),
  patch: (endpoint, body, headers) => request(endpoint, { method: 'PATCH', body, headers }),
  delete: (endpoint, headers) => request(endpoint, { method: 'DELETE', headers }),
  upload: (endpoint, formData, method = 'POST') => request(endpoint, { method, body: formData }),
};
