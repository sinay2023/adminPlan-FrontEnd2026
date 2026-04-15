import React from "react";
import { useNavigate } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import LineaNegocioCard from "../components/LineaNegocioCard";
import { useLineaNegocio } from "../hooks/useLineaNegocio";

export function LineaNegocio() {
  const {
    tab,
    setTab,
    goToGestionPlanes,
    goToDashboard,
    lineas,
    loadingLineas,
  } = useLineaNegocio();

  const navigate = useNavigate();

  return (
    <div className="plan_container">

      <div className="plan_layout">

        {/* SIDEBAR */}
        <Sidebar tab={tab} setTab={setTab} />

        {/* MAIN */}
        <main className="plan_main">

          <div className="plan_content_wrapper">

            {/* HEADER */}
            <Header />

            {/* DASHBOARD */}
            {tab === "dashboard" && (
              <>
                {/* HERO */}
                <div className="ln_hero">
                  <div className="ln_hero_text">
                    <h2>Líneas de negocio</h2>
                    <p>
                      Selecciona una línea de negocio para explorar
                      y gestionar sus planes de seguro.
                    </p>
                  </div>
                </div>

                {/* GRID DE CARDS */}
                {loadingLineas ? (
                  <p style={{ padding: "20px", color: "var(--text-muted)" }}>
                    Cargando líneas de negocio…
                  </p>
                ) : (
                  <LineaNegocioCard lineas={lineas} />
                )}
              </>
            )}

            {/* GESTIÓN DE PLANES */}
            {tab === "gestion_planes" && (
              <div className="plan_card">
                <h2>Gestión de Planes</h2>
                <button
                  className="plan_btn_secondary"
                  onClick={goToDashboard}
                >
                  Volver
                </button>
              </div>
            )}

          </div>

        </main>

      </div>

      {/* FOOTER */}
      <footer className="plan_footer">
        <div className="plan_footer_red"></div>
        <div className="plan_footer_blue">
          <p>Copyright - Qait © 2026</p>
        </div>
      </footer>

    </div>
  );
}

export default LineaNegocio;
