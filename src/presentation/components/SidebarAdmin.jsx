import {
  FaBriefcase,
  FaBoxes,
  FaShieldAlt,
  FaSlidersH,
  FaCog,
  FaUsers,
  FaSignOutAlt,
  FaLayerGroup,
  FaChevronDown,
  FaGift,
  FaCheckCircle,
  FaCalculator,
  FaMoneyBillWave,
  FaChartPie,
  FaBuilding,
  FaCogs,
  FaUserShield,
  FaProjectDiagram,
  FaSitemap,
  FaTags,
} from "react-icons/fa";

import { NavLink, useNavigate } from "react-router-dom";
import { useSidebarAdmin } from "../hooks/useSidebarAdmin";
import { authRepositoryImpl } from "../../infrastructure/repositories/authRepositoryImpl.js";

export function SidebarAdmin() {
  const navigate = useNavigate();
  const {
    openGeneracion,
    setOpenGeneracion,
    openBeneficios,
    setOpenBeneficios,
    openGeneral,
    setOpenGeneral,
    openEmisor,
    setOpenEmisor,
    openPlanes,
    setOpenPlanes,
    showDevMessage,
    handleDevClick,
  } = useSidebarAdmin();

  const handleLogout = () => {
    authRepositoryImpl.logout();
    navigate("/");
  };

  const getNavLinkClass = ({ isActive }) =>
    `plan_nav_link ${isActive ? "active" : ""}`;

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
        <NavLink to="/mantenimiento-linea-negocio" className={getNavLinkClass}>
          <FaBriefcase className="nav_icon" />
          <span className="nav_text">Línea de negocio</span>
        </NavLink>

        {/* GENERACIÓN */}
        <div
          className="plan_nav_link"
          onClick={() => setOpenGeneracion(!openGeneracion)}
        >
          <FaShieldAlt className="nav_icon" />
          <span className="nav_text">Generación de planes</span>

          <FaChevronDown
            style={{
              marginLeft: "auto",
              transform: openGeneracion ? "rotate(180deg)" : "rotate(0)",
            }}
          />
        </div>

        {openGeneracion && (
          <div className="submenu">
            <NavLink to="/productos" className={getNavLinkClass}>
              <FaBoxes className="nav_icon" />
              <span className="nav_text">Productos</span>
            </NavLink>

            <div
              className="plan_nav_link"
              onClick={() => setOpenPlanes(!openPlanes)}
            >
              <FaShieldAlt className="nav_icon" />
              <span className="nav_text">Planes</span>

              <FaChevronDown
                style={{
                  marginLeft: "auto",
                  transform: openPlanes ? "rotate(180deg)" : "rotate(0)",
                }}
              />
            </div>

            {openPlanes && (
              <div className="submenu">
                <NavLink to="/plan" className={getNavLinkClass}>
                  <FaShieldAlt className="nav_icon" />
                  <span className="nav_text">Plan</span>
                </NavLink>

                <NavLink to="/tipo-plan" className={getNavLinkClass}>
                  <FaLayerGroup className="nav_icon" />
                  <span className="nav_text">Tipo plan</span>
                </NavLink>
              </div>
            )}

            <div
              className="plan_nav_link"
              onClick={() => setOpenGeneral(!openGeneral)}
            >
              <FaGift className="nav_icon" />
              <span className="nav_text">General</span>

              <FaChevronDown
                style={{
                  marginLeft: "auto",
                  transform: openGeneral ? "rotate(180deg)" : "rotate(0)",
                }}
              />
            </div>

            {openGeneral && (
              <div className="submenu">
                <NavLink to="/valores-aceptacion" className={getNavLinkClass}>
                  <FaCheckCircle className="nav_icon" />
                  <span className="nav_text">Valores de aceptación</span>
                </NavLink>

                <NavLink to="/tipo-calculo" className={getNavLinkClass}>
                  <FaCalculator className="nav_icon" />
                  <span className="nav_text">Tipo cálculo</span>
                </NavLink>

                <NavLink to="/grupo-plan" className={getNavLinkClass}>
                  <FaLayerGroup className="nav_icon" />
                  <span className="nav_text">Grupo plan</span>
                </NavLink>

                <NavLink to="/moneda" className={getNavLinkClass}>
                  <FaMoneyBillWave className="nav_icon" />
                  <span className="nav_text">Moneda</span>
                </NavLink>

                <NavLink to="/clientes-asociados" className={getNavLinkClass}>
                  <FaUsers className="nav_icon" />
                  <span className="nav_text">Clientes asociados</span>
                </NavLink>

                <NavLink to="/esquema-aportacion" className={getNavLinkClass}>
                  <FaChartPie className="nav_icon" />
                  <span className="nav_text">Esquema de aportación</span>
                </NavLink>
              </div>
            )}

            <div
              className="plan_nav_link"
               onClick={handleDevClick}
            >
              <FaBuilding className="nav_icon" />
              <span className="nav_text">Emisor</span>

              <FaChevronDown
                style={{
                  marginLeft: "auto",
                  transform: openEmisor ? "rotate(180deg)" : "rotate(0)",
                }}
              />
            </div>

            {openEmisor && (
              <div className="submenu">
                <div className="plan_nav_link" onClick={handleDevClick}>
                  <FaBuilding className="nav_icon" />
                  <span className="nav_text">Datos</span>
                </div>

                <div className="plan_nav_link" onClick={handleDevClick}>
                  <FaCogs className="nav_icon" />
                  <span className="nav_text">Configuración</span>
                </div>

                <div className="plan_nav_link" onClick={handleDevClick}>
                  <FaProjectDiagram className="nav_icon" />
                  <span className="nav_text">Reglas</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* BENEFICIOS */}
        <div
          className="plan_nav_link"
          onClick={() => setOpenBeneficios(!openBeneficios)}
        >
          <FaGift className="nav_icon" />
          <span className="nav_text">Beneficios</span>

          <FaChevronDown
            style={{
              marginLeft: "auto",
              transform: openBeneficios ? "rotate(180deg)" : "rotate(0)",
            }}
          />
        </div>

        {openBeneficios && (
          <div className="submenu">
            <NavLink to="/beneficios-padre" className={getNavLinkClass}>
              <FaSitemap className="nav_icon" />
              <span className="nav_text">Beneficios padre</span>
            </NavLink>

            <NavLink to="/beneficios" className={getNavLinkClass}>
              <FaGift className="nav_icon" />
              <span className="nav_text">Beneficios</span>
            </NavLink>

            <NavLink to="/tipo-beneficio" className={getNavLinkClass}>
              <FaTags className="nav_icon" />
              <span className="nav_text">Tipo de beneficios</span>
            </NavLink>
          </div>
        )}

        <div onClick={handleDevClick} className="plan_nav_link">
          <FaSlidersH className="nav_icon" />
          <span className="nav_text">Atributos</span>
        </div>
        <NavLink to="/roles" className={getNavLinkClass}>
          <FaUserShield className="nav_icon" />
          <span className="nav_text">Roles</span>
        </NavLink>

        <div onClick={handleDevClick} className="plan_nav_link">
          <FaUsers className="nav_icon" />
          <span className="nav_text">Usuarios</span>
        </div>

        <span className="plan_nav_text_divider">Configuración</span>

        <div onClick={handleDevClick} className="plan_nav_link">
          <FaCog className="nav_icon" />
          <span className="nav_text">Configuración</span>
        </div>

        <button
          className="plan_nav_link"
          onClick={handleLogout}
          style={{ background: "none", border: "none", cursor: "pointer", width: "100%", textAlign: "left" }}
        >
          <FaSignOutAlt className="nav_icon" />
          <span className="nav_text">Salir</span>
        </button>
      </nav>

      {showDevMessage && <div className="dev-toast">EN DESARROLLO</div>}
    </aside>
  );
}

export default SidebarAdmin;
