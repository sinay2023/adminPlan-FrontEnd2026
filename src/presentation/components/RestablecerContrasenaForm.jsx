import { FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import { useRestablecerContrasena } from "../hooks/useRestablecerContrasena.js";

export function RestablecerContrasenaForm() {
  const {
    nueva, setNueva,
    confirmar, setConfirmar,
    showNueva, setShowNueva,
    showConfirmar, setShowConfirmar,
    loading, error, canSubmit,
    handleRestablecer,
  } = useRestablecerContrasena();

  return (
    <form onSubmit={handleRestablecer} className="login-form">

      <h1>Nueva contraseña</h1>
      <p className="subtitle">Introduce y confirma tu nueva contraseña de acceso.</p>

      <label>Contraseña nueva</label>
      <div className="input-group">
        <FaLock className="input-icon" />
        <input
          type={showNueva ? "text" : "password"}
          placeholder="********"
          value={nueva}
          onChange={(e) => setNueva(e.target.value)}
        />
        <span className="password-toggle" onClick={() => setShowNueva(!showNueva)}>
          {showNueva ? <FaEyeSlash /> : <FaEye />}
        </span>
      </div>

      <label>Confirmar contraseña</label>
      <div className="input-group">
        <FaLock className="input-icon" />
        <input
          type={showConfirmar ? "text" : "password"}
          placeholder="********"
          value={confirmar}
          onChange={(e) => setConfirmar(e.target.value)}
        />
        <span className="password-toggle" onClick={() => setShowConfirmar(!showConfirmar)}>
          {showConfirmar ? <FaEyeSlash /> : <FaEye />}
        </span>
      </div>

      {error && <p className="error">{error}</p>}

      <button type="submit" className="btn-login" disabled={!canSubmit || loading}>
        {loading ? "Guardando..." : "Guardar contraseña"}
      </button>

    </form>
  );
}

export default RestablecerContrasenaForm;
