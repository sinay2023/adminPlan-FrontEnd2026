// Implementación real del repositorio de autenticación
// Conecta con el backend Django a través del servicio API central

import api from '../services/api.js';

export const authRepositoryImpl = {
  // ── INICIO DE SESIÓN ──────────────────────────────────────────
  // ANTES (mock):
  // login: async (email, password) => {
  //   return { email, token: "fake-token" };
  // },

  // llamada real al endpoint /api/inicio-sesion/
  login: async (correo, password) => {
    const { data } = await api.post('/api/inicio-sesion/', {
      username: correo, // SimpleJWT usa 'username' por defecto
      password,
    });

    // Guardamos tokens y datos del usuario en localStorage
    localStorage.setItem('access_token', data.access);
    localStorage.setItem('refresh_token', data.refresh);
    localStorage.setItem('usuario', JSON.stringify(data.usuario));

    return data;
  },

  // ── REGISTRO DE USUARIO ───────────────────────────────────────
  register: async (formData) => {
    const payload = {
      nombre:            formData.nombres        ?? formData.nombre,
      apellido_paterno:  formData.apellidoPaterno ?? formData.apellido_paterno,
      apellido_materno:  formData.apellidoMaterno ?? formData.apellido_materno ?? "",
      correo:            formData.email           ?? formData.correo,
      password:          formData.password,
      fecha_nacimiento:  formData.fechaNacimiento ?? formData.fecha_nacimiento ?? null,
    };
    const { data } = await api.post('/api/registro/', payload);
    return data;
  },

  // ── CERRAR SESIÓN ─────────────────────────────────────────────
  logout: () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('usuario');
  },

  // ── RECUPERAR CONTRASEÑA ──────────────────────────────────────
  recuperarPassword: async (correo) => {
    const { data } = await api.post('/api/recuperar-password/', { correo });
    return data;
  },

  // ── CONFIRMAR NUEVA CONTRASEÑA ────────────────────────────────
  confirmarPassword: async (token, password) => {
    const { data } = await api.post('/api/confirmar-password/', { token, password });
    return data;
  },
};
