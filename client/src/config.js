// Backend address.
// Locally: http://localhost:5000 (nothing to set).
// Online: set VITE_API_URL on Render, e.g. https://hireflow-api.onrender.com
export const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/+$/, "");
export const API_BASE = `${API_URL}/api`;
