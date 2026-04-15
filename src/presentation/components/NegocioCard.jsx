import React from "react";

export function NegocioCard({ title, description, icon, onClick, blocked }) {
  return (
    <div
      className={`plan_dashboard_card ln_negocio${blocked ? " plan_cat_blocked" : ""}`}
      onClick={!blocked ? onClick : undefined}
      style={{ cursor: blocked ? "default" : "pointer" }}
    >
      <div className="plan_card_visual_header">
        <div className="plan_card_icon_circle">{icon}</div>
      </div>

      <div className="plan_card_content">
        <h3 className="plan_card_title">{title}</h3>
        <p className="plan_card_description">{description}</p>

        {blocked ? (
          <span className="ln_badge_soon">Próximamente</span>
        ) : (
          <button className="plan_card_btn_select" onClick={onClick}>
            Seleccionar
          </button>
        )}
      </div>
    </div>
  );
}

export default NegocioCard;
