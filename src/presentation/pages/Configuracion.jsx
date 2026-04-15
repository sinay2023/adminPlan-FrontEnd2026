import React from "react";
import Sidebar from "../components/Sidebar.jsx";
import Header from "../components/Header.jsx";
import ConfiguracionCard from "../components/ConfiguracionCard.jsx";
import { FaArrowLeft, FaFolderOpen } from "react-icons/fa";
import { useConfiguracion } from "../hooks/useConfiguracion";

export function Configuracion() {
  const {
    tab,
    setTab,
    goToGestionConfig,
    goToDashboard,
  } = useConfiguracion();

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

            <div className="plan_card">
              <h2>Configuración</h2>
              <p>Aquí puedes ajustar el sistema, el idioma y los usuarios.</p>
            </div>

            {/* DASHBOARD */}
            {tab === "dashboard" && (
              <ConfiguracionCard onSelect={goToGestionConfig} />
            )}

            {/* PANEL */}
            {tab === "gestion_config" && (
              <div className="plan_card plan_fade_in">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "20px",
                  }}
                >
                  <h2>Panel de Configuración</h2>

                  <button
                    className="plan_btn_secondary"
                    onClick={goToDashboard}
                  >
                    <FaArrowLeft /> Volver
                  </button>
                </div>

                <hr className="plan_divider" />

                <div
                  style={{
                    padding: "40px",
                    textAlign: "center",
                    color: "var(--darkgray)",
                  }}
                >
                  <FaFolderOpen
                    size={50}
                    style={{ marginBottom: "20px", opacity: 0.5 }}
                  />
                  <p>Aquí irá el módulo seleccionado</p>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* FOOTER */}
      <footer className="plan_footer">
        <div className="plan_footer_red"></div>
        <div className="plan_footer_blue">
          <p>Copyright © 2026 QAIT</p>
        </div>
      </footer>
    </div>
  );
}

export default Configuracion;