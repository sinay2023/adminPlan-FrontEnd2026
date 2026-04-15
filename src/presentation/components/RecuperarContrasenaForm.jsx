import { FaEnvelope } from "react-icons/fa";
import { useRecuperarContrasena } from "../hooks/useRecuperarContrasena.js";

export function RecuperarContrasenaForm() {
  const {
    correo, setCorreo, emailValido,
    showModal, enviado, loading, error,
    handleBuscar, handleConfirmar, handleCerrarModal,
  } = useRecuperarContrasena();

  return (
    <>
      <form onSubmit={handleBuscar} className="login-form">

        <h1>Recuperar contraseña</h1>
        <p className="subtitle">Introduce el correo electrónico de tu cuenta.</p>

        <label>Correo electrónico</label>
        <div className="input-group">
          <FaEnvelope className="input-icon" />
          <input
            type="email"
            placeholder="nombredeusuario@dominioempresarial"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
          />
        </div>

        <button type="submit" className="btn-login" disabled={!emailValido}>
          Buscar
        </button>

      </form>

      {/* ── MODAL DE CONFIRMACIÓN ─────────────────────────── */}
      {showModal && (
        <div className="modal_overlay">
          <div className="modal">

            {!enviado ? (
              <>
                <h2>Confirmar envío</h2>
                <p>
                  Se enviará un enlace para restablecer la contraseña a:
                  <br />
                  <strong>{correo}</strong>
                </p>

                {error && <p className="error" style={{ marginBottom: "0.5rem" }}>{error}</p>}

                <div className="modal_buttons">
                  <button className="btn_cancel" onClick={handleCerrarModal}>
                    Cancelar
                  </button>
                  <button className="btn_save" onClick={handleConfirmar}>
                    Confirmar
                  </button>
                </div>
              </>
            ) : (
              <>
                <h2>Correo enviado</h2>
                <p>
                  Hemos enviado un enlace de recuperación a <strong>{correo}</strong>.
                  <br />
                  Revisa tu bandeja de entrada y sigue las instrucciones.
                </p>
                <div className="modal_buttons">
                  <button className="btn_save" onClick={handleCerrarModal}>
                    Aceptar
                  </button>
                </div>
              </>
            )}

          </div>
        </div>
      )}
    </>
  );
}

export default RecuperarContrasenaForm;
