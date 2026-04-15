import {
  FaHome,
  FaBox,
  FaGift,
  FaTags,
  FaList,
  FaCog,
  FaUserPlus,
  FaSignOutAlt,
  FaBriefcase,
} from "react-icons/fa";
import { NavLink, useNavigate } from "react-router-dom";
import { authRepositoryImpl } from "../../infrastructure/repositories/authRepositoryImpl.js";

export function Sidebar() {
  const navigate = useNavigate();
  const getNavLinkClass = ({ isActive }) =>
    `plan_nav_link ${isActive ? "active" : ""}`;

  const handleLogout = () => {
    authRepositoryImpl.logout();
    navigate("/");
  };

  return (
    <aside className="plan_sidebar">
      <div className="plan_logo_section">
        <img
          src="/src/assets/logo_qait.png"
          alt="logo"
          className="plan_logo_img"
        />
      </div>

      <hr className="plan_divider" />

      <nav className="plan_nav">
        <NavLink to="/linea-negocio" className={getNavLinkClass}>
          <FaBriefcase /> Línea de negocio
        </NavLink>
        <span className="plan_nav_text_divider">Configuración</span>

        <NavLink to="/configuracion" className={getNavLinkClass}>
          <FaCog /> Configuración
        </NavLink>

        <button className="plan_nav_link" onClick={handleLogout} style={{ background: "none", border: "none", cursor: "pointer", width: "100%", textAlign: "left" }}>
          <FaSignOutAlt /> Salir
        </button>
      </nav>
    </aside>
  );
}

export default Sidebar;
