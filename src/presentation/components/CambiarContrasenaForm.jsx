import { FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import { useCambiarContrasena } from "../hooks/useCambiarContrasena";

export function CambiarContrasenaForm() {

  const {
    actual,
    setActual,
    nueva,
    setNueva,
    confirmar,
    setConfirmar,

    showActual,
    setShowActual,
    showNueva,
    setShowNueva,
    showConfirmar,
    setShowConfirmar,

    loading,
    error,
    success,
    canChangePassword,
    handleChangePassword
  } = useCambiarContrasena();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canChangePassword) return;

    await handleChangePassword();
  };

  return (
    <form onSubmit={handleSubmit} className="login-form">

      <h1>Cambiar contraseña</h1>

      <p className="subtitle">
        Actualiza tu contraseña de acceso al sistema.
      </p>

      <label>Contraseña actual</label>
      <div className="input-group">
        <FaLock className="input-icon"/>

        <input
          type={showActual ? "text" : "password"}
          placeholder="********"
          value={actual}
          onChange={(e)=>setActual(e.target.value)}
          required
        />

        <span
          className="password-toggle"
          onClick={()=>setShowActual(!showActual)}
        >
          {showActual ? <FaEyeSlash/> : <FaEye/>}
        </span>
      </div>


      <label>Nueva contraseña</label>
      <div className="input-group">
        <FaLock className="input-icon"/>

        <input
          type={showNueva ? "text" : "password"}
          placeholder="********"
          value={nueva}
          onChange={(e)=>setNueva(e.target.value)}
          required
        />

        <span
          className="password-toggle"
          onClick={()=>setShowNueva(!showNueva)}
        >
          {showNueva ? <FaEyeSlash/> : <FaEye/>}
        </span>
      </div>


      <label>Confirmar contraseña</label>
      <div className="input-group">
        <FaLock className="input-icon"/>

        <input
          type={showConfirmar ? "text" : "password"}
          placeholder="********"
          value={confirmar}
          onChange={(e)=>setConfirmar(e.target.value)}
          required
        />

        <span
          className="password-toggle"
          onClick={()=>setShowConfirmar(!showConfirmar)}
        >
          {showConfirmar ? <FaEyeSlash/> : <FaEye/>}
        </span>
      </div>

      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}

      <button
        type="submit"
        className="btn-login"
        disabled={!canChangePassword || loading}
      >
        {loading ? "Cargando..." : "Cambiar contraseña"}
      </button>

    </form>
  );

}