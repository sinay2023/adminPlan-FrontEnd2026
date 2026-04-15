import { useState } from "react";
import { FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import { useCambiarContrasenaAntigua } from "../hooks/useCambiarContrasenaAntigua.js";

export function CambiarContrasenaAntiguaForm() {
  const {
    actual,
    setActual,
    nueva,
    setNueva,
    confirmar,
    setConfirmar,
    handleChangePassword,
    loading,
    error,
    success,
    canSubmit,
  } = useCambiarContrasenaAntigua();

  // State para mostrar/ocultar cada input
  const [showActual, setShowActual] = useState(false);
  const [showNueva, setShowNueva] = useState(false);
  const [showConfirmar, setShowConfirmar] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await handleChangePassword();
  };

  return (
    <form onSubmit={handleSubmit} className="login-form">

      <h1>Cambiar Contraseña</h1>
      <p className="subtitle">Ingrese su nueva contraseña</p>

      {/* Contraseña actual */}
      <label>Contraseña actual</label>
      <div className="input-group">
        <FaLock className="input-icon" />
        <input
          type={showActual ? "text" : "password"}
          placeholder="********"
          value={actual}
          onChange={(e) => setActual(e.target.value)}
          required
        />
        <span className="password-toggle" onClick={() => setShowActual(!showActual)}>
          {showActual ? <FaEyeSlash /> : <FaEye />}
        </span>
      </div>

      {/* Nueva contraseña */}
      <label>Nueva contraseña</label>
      <div className="input-group">
        <FaLock className="input-icon" />
        <input
          type={showNueva ? "text" : "password"}
          placeholder="********"
          value={nueva}
          onChange={(e) => setNueva(e.target.value)}
          required
        />
        <span className="password-toggle" onClick={() => setShowNueva(!showNueva)}>
          {showNueva ? <FaEyeSlash /> : <FaEye />}
        </span>
      </div>

      {/* Confirmar contraseña */}
      <label>Confirmar contraseña</label>
      <div className="input-group">
        <FaLock className="input-icon" />
        <input
          type={showConfirmar ? "text" : "password"}
          placeholder="********"
          value={confirmar}
          onChange={(e) => setConfirmar(e.target.value)}
          required
        />
        <span className="password-toggle" onClick={() => setShowConfirmar(!showConfirmar)}>
          {showConfirmar ? <FaEyeSlash /> : <FaEye />}
        </span>
      </div>

      {/* Mensajes */}
      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}

      <button type="submit" className="btn-login" disabled={loading || !canSubmit}>
        {loading ? "Cambiando..." : "Aceptar"}
      </button>
    </form>
  );
}