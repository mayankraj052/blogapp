export const API_URL = import.meta.env.VITE_API_URL;

// Example fetch helper
export const fetchAPI = async (url, options = {}) => {
  const response = await fetch(`${API_URL}${url}`, options);

  // Read body as text once
  const text = await response.text();

  // If not ok, attempt to parse server error JSON and throw a richer Error
  if (!response.ok) {
    let parsed = null;
    try {
      parsed = text ? JSON.parse(text) : null;
    } catch (e) {
      parsed = null;
    }
    const message = parsed?.message || `Request failed with status ${response.status}`;
    const err = new Error(message);
    err.status = response.status;
    err.body = parsed || text;
    throw err;
  }

  // ✅ Handle empty responses (204 No Content)
  if (!text) return null; // return null if empty
  return JSON.parse(text);
};

// Auth-aware fetch
export const authFetch = async (url, options = {}, token) => {
  const headers = options.headers || {};
  if (token) headers['Authorization'] = `Bearer ${token}`;
  return fetchAPI(url, { ...options, headers });
};

export default API_URL;
