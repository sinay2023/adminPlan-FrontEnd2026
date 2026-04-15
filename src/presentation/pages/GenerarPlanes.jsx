import React, { useState } from "react";
import Sidebar from "../components/Sidebar.jsx";
import Header from "../components/Header.jsx";
import FormGenerarPlanes from "../components/FormGenerarPlanes.jsx";

export function GenerarPlanes() {
  const [tab, setTab] = useState("dashboard");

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
              <div className="plan_card">
                <h2>Bienvenido al módulo de Planes</h2>
                <p>
                  Actualice su lista de planes. Puede crear planes nuevos,
                  modificar los existentes o realizar copias de los mismos.
                </p>

                <FormGenerarPlanes />
              </div>
            )}

            {/* OTRA VISTA */}
            {tab === "gestion_planes" && (
              <div className="plan_card">
                <h2>Gestión de Planes</h2>

                <button
                  className="plan_btn_secondary"
                  onClick={() => setTab("dashboard")}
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

export default GenerarPlanes;