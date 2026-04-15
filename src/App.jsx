import "./App.css";
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import { ProtectedRoute } from "./presentation/components/ProtectedRoute";

import { LoginPage } from "./presentation/pages/LoginPage";
import { LineaNegocio } from "./presentation/pages/LineaNegocio";
import { GenerarPlanes } from "./presentation/pages/GenerarPlanes";
import { Configuracion } from "./presentation/pages/Configuracion";
import { Registro } from "./presentation/pages/Registro";
import { RecuperarContrasena } from "./presentation/pages/RecuperarContrasena";
import { CambiarContrasena } from "./presentation/pages/CambiarContrasena";
import { CambiarContrasenaAntigua } from "./presentation/pages/CambiarContrasenaAntigua";
import { RestablecerContrasena } from "./presentation/pages/RestablecerContrasena";
import { MantenimientoProducto } from "./presentation/pages/MantenimientoProducto";
import { MantenimientoLineaNegocio } from "./presentation/pages/MantenimientoLineaNegocio";
import { MantenimientoPlanes } from "./presentation/pages/MantenimientoPlanes";
import { MantenimientoBeneficios } from "./presentation/pages/MantenimientoBeneficios";
import { MantenimientoTipoBeneficio } from "./presentation/pages/MantenimientoTipoBeneficio";
import { MantenimientoBeneficioPadre } from "./presentation/pages/MantenimientoBeneficioPadre";
import { MantenimientoRoles } from "./presentation/pages/MantenimientoRoles";
import { MantenimientoValoresAceptacion } from "./presentation/pages/MantenimientoValoresAceptacion";
import { MantenimientoMoneda } from "./presentation/pages/MantenimientoMoneda";
import { MantenimientoTipoCalculo } from "./presentation/pages/MantenimientoTipoCalculo";
import { MantenimientoClientesAsociados } from "./presentation/pages/MantenimientoClientesAsociados";
import { MantenimientoTipoPlan } from "./presentation/pages/MantenimientoTipoPlan";
import { MantenimientoGrupoPlan } from "./presentation/pages/MantenimientoGrupoPlan";
import { MantenimientoEsquemaAportacion } from "./presentation/pages/MantenimientoEsquemaAportacion";
import { Planes } from "./presentation/pages/Planes";

import { Navbar } from "./presentation/components/Navbar";
import { Footer } from "./presentation/components/Footer";

// Layout para las páginas públicas (login, registro, recuperar contraseña)
function PublicLayout() {
  return (
    <>
      <Navbar />
      <main className="content">
        <Outlet />
      </main>
      <Footer variant="public" />
    </>
  );
}

// Layout base para páginas privadas (sin navbar/footer extra — cada página tiene su propio Sidebar)
function PrivateLayout() {
  return (
    <main className="content">
      <Outlet />
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <Routes>

        {/* ── RUTAS PÚBLICAS (sin autenticación) ───────────────── */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<LoginPage />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/recuperar-contrasena" element={<RecuperarContrasena />} />
          <Route path="/cambiar-contrasena" element={<CambiarContrasena />} />
          <Route path="/cambiar-contrasena-antigua" element={<CambiarContrasenaAntigua />} />
          <Route path="/restablecer-contrasena" element={<RestablecerContrasena />} />
        </Route>

        {/* ── RUTAS DE USUARIO (autenticado — cualquier rol) ───── */}
        <Route element={<ProtectedRoute />}>
          <Route element={<PrivateLayout />}>
            <Route path="/linea-negocio" element={<LineaNegocio />} />
            <Route path="/planes" element={<Planes />} />
            <Route path="/generar-planes" element={<GenerarPlanes />} />
            <Route path="/configuracion" element={<Configuracion />} />
          </Route>
        </Route>

        {/* ── RUTAS DE ADMINISTRADOR (solo rol admin) ──────────── */}
        <Route element={<ProtectedRoute soloAdmin />}>
          <Route element={<PrivateLayout />}>
            <Route path="/mantenimiento-linea-negocio" element={<MantenimientoLineaNegocio />} />
            <Route path="/productos" element={<MantenimientoProducto />} />
            <Route path="/plan" element={<MantenimientoPlanes />} />
            <Route path="/beneficios" element={<MantenimientoBeneficios />} />
            <Route path="/tipo-beneficio" element={<MantenimientoTipoBeneficio />} />
            <Route path="/beneficios-padre" element={<MantenimientoBeneficioPadre />} />
            <Route path="/roles" element={<MantenimientoRoles />} />
            <Route path="/valores-aceptacion" element={<MantenimientoValoresAceptacion />} />
            <Route path="/tipo-calculo" element={<MantenimientoTipoCalculo />} />
            <Route path="/moneda" element={<MantenimientoMoneda />} />
            <Route path="/clientes-asociados" element={<MantenimientoClientesAsociados />} />
            <Route path="/tipo-plan" element={<MantenimientoTipoPlan />} />
            <Route path="/grupo-plan" element={<MantenimientoGrupoPlan />} />
            <Route path="/esquema-aportacion" element={<MantenimientoEsquemaAportacion />} />
          </Route>
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
