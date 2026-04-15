// Componente de ruta protegida.
// Verifica que exista un token válido en localStorage y que el usuario
// tenga el rol requerido antes de renderizar la vista.
//
// Uso en App.jsx:
//   <Route element={<ProtectedRoute />}>          ← cualquier usuario autenticado
//   <Route element={<ProtectedRoute soloAdmin />}> ← solo administradores

import { Navigate, Outlet } from "react-router-dom";

export function ProtectedRoute({ soloAdmin = false }) {
  const token = localStorage.getItem("access_token");
  const usuario = JSON.parse(localStorage.getItem("usuario") || "null");

  // Sin sesión → redirigir al login
  if (!token || !usuario) {
    return <Navigate to="/" replace />;
  }

  // Ruta exclusiva para admins pero el usuario es normal → su dashboard
  if (soloAdmin && usuario.rol !== "admin") {
    return <Navigate to="/linea-negocio" replace />;
  }

  // Autorizado → renderizar la ruta hija
  return <Outlet />;
}

export default ProtectedRoute;
