import React from "react";
import NegocioCard from "./NegocioCard";
import {
  FaHeartbeat,
  FaFirstAid,
  FaCar,
  FaPaw,
  FaHouseUser,
  FaShieldAlt,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

// Mapa estático: clave_linea_negocio → ícono de React
// Para claves no registradas se usa FaShieldAlt como respaldo
const ICON_MAP = {
  LVI: <FaHeartbeat />,
  GGM: <FaFirstAid />,
  AUT: <FaCar />,
  MAS: <FaPaw />,
  HOG: <FaHouseUser />,
};

export function LineaNegocioCard({ lineas }) {
  const navigate = useNavigate();

  // Activas primero, luego inactivas (mantiene orden de backend dentro de cada grupo)
  const sorted = [...lineas].sort((a, b) => Number(b.activo) - Number(a.activo));

  return (
    <div className="plan_dashboard_grid plan_fade_in">
      {sorted.map((line) => (
        <NegocioCard
          key={line.id}
          title={line.linea_negocio}
          description={line.descripcion_linea_negocio}
          icon={ICON_MAP[line.clave_linea_negocio] ?? <FaShieldAlt />}
          blocked={!line.activo}
          onClick={() => {
            if (line.activo) navigate("/planes");
          }}
        />
      ))}
    </div>
  );
}

export default LineaNegocioCard;
