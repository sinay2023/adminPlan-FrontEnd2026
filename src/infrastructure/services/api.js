// Servicio central de Axios con manejo de JWT
// Toda comunicación con el backend pasa por esta instancia

import axios from 'axios';

const API_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

// ──────────────────────────────────────────────────────────────
// Interceptor de REQUEST: agrega el token de acceso JWT
// ──────────────────────────────────────────────────────────────
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ──────────────────────────────────────────────────────────────
// Interceptor de RESPONSE: renueva el token si expira (401)
// ──────────────────────────────────────────────────────────────
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const solicitudOriginal = error.config;

    if (error.response?.status === 401 && !solicitudOriginal._retry) {
      solicitudOriginal._retry = true;
      const refreshToken = localStorage.getItem('refresh_token');

      if (refreshToken) {
        try {
          const { data } = await axios.post(`${API_URL}/api/token/refresh/`, {
            refresh: refreshToken,
          });
          localStorage.setItem('access_token', data.access);
          solicitudOriginal.headers['Authorization'] = `Bearer ${data.access}`;
          return api(solicitudOriginal);
        } catch {
          // Si el refresh falla, cerramos sesión
          localStorage.clear();
          window.location.href = '/';
        }
      }
    }

    return Promise.reject(error);
  }
);

export default api;
