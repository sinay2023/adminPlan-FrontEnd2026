import { useState } from "react";
import user from "../../assets/user.png";

export function Header() {
  const [showDevMessage, setShowDevMessage] = useState(false);

  const handleDevClick = (e) => {
    e.preventDefault();
    setShowDevMessage(true);

    setTimeout(() => {
      setShowDevMessage(false);
    }, 2000);
  };

  const usuarioData = JSON.parse(localStorage.getItem("usuario") || "null");
  const nombreCompleto = usuarioData
    ? `${usuarioData.nombre ?? ""} ${usuarioData.apellido ?? ""}`.trim()
    : "Usuario";

  return (
    <header className="plan_header_user_box">
      <div className="plan_user_left">
        <img
          src={user}
          alt="user"
          className="plan_user_avatar_large"
        />

        <div>
          <p className="plan_user_title">¡Hola!</p>
          <h3 className="plan_user_name_large">{nombreCompleto}</h3>
        </div>
      </div>

      <button
        className="plan_btn_primary"
        onClick={handleDevClick}
      >
        Editar Perfil
      </button>

      {showDevMessage && (
        <div className="dev-toast">
          EN DESARROLLO
        </div>
      )}
    </header>
  );
}

export default Header;