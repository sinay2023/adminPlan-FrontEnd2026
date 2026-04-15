import React from "react";
import {
  FaLanguage,
  FaCogs,
  FaUserShield,
  FaFolderOpen,
} from "react-icons/fa";

export function ConfiguracionCard({ onSelect }) {
  const configs = [
    {
      id: "idioma",
      title: "Idioma",
      desc: "Selecciona el idioma del sistema",
      icon: <FaLanguage />,
      colorClass: "config_idioma",
    },
    {
      id: "configuracion",
      title: "Configuración",
      desc: "Ajuste general del sistema",
      icon: <FaCogs />,
      colorClass: "config_config",
    },
    {
      id: "usuarios",
      title: "Usuarios",
      desc: "Gestiona usuarios y accesos",
      icon: <FaUserShield />,
      colorClass: "usuario_config",
    },
    {
      id: "catalogos",
      title: "Catálogos",
      desc: "Administrar productos",
      icon: <FaFolderOpen />,
      colorClass: "catalogos_config",
    },
  ];

  return (
    <div className="plan_dashboard_grid plan_fade_in">
      {configs.map((item) => (
        <div
          key={item.id}
          className={`plan_dashboard_card ${item.colorClass}`}
        >
          <div className="plan_card_visual_header">
            <div className="plan_card_icon_circle">
              {item.icon}
            </div>
          </div>

          <div className="plan_card_content">
            <h3 className="plan_card_title">{item.title}</h3>
            <p className="plan_card_description">{item.desc}</p>

            <button
              className="plan_card_btn_select"
              onClick={onSelect}
            >
              Gestionar
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ConfiguracionCard;