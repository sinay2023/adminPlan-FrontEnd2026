import React from "react";
import useFormGenerarPlanes from "../hooks/useFormGenerarPlanes.js";

export function FormGenerarPlanes() {
  const {
    activeTab,
    setActiveTab,
    indicadorActivo,
    toggleIndicadorActivo,
    formData,
    handleFormChange,
  } = useFormGenerarPlanes();

  return (
    <div className="plan_general_container">
      <div className="plan_form_top">
        <div className="plan_field">
          <select>
            <option>Seleccione el producto - Descripción</option>
          </select>
        </div>

        <div className="plan_field">
          <select>
            <option>Seleccione una plan - Descripción</option>
          </select>
        </div>

        {/* TABS */}
      </div>
      <div className="plan_tabs">
        <button
          className={`plan_tab ${activeTab === "general" ? "active" : ""}`}
          onClick={() => setActiveTab("general")}
        >
          General
        </button>

        <button
          className={`plan_tab ${activeTab === "emisor" ? "active" : ""}`}
          onClick={() => setActiveTab("emisor")}
        >
          Emisor
        </button>
      </div>

      {/* CONTENIDO */}
      {activeTab === "general" && (
        <div className="plan_general_container">
          <div className="plan_general_top_row">
            <div className="plan_general_box plan_general_acceptance_values">
              <h4 className="plan_general_title underline">
                Valores de aceptación
              </h4>

              <div className="plan_general_acceptance_grid">
                <div></div>
                <div className="plan_general_grid_header">Mínimo</div>
                <div className="plan_general_grid_header">Máximo</div>

                <span>Edad:</span>
                <select>
                  <option>1 Año</option>
                </select>
                <select>
                  <option>60 Años</option>
                </select>

                <span>Plazo:</span>
                <select>
                  <option>Plazo 1</option>
                </select>
                <select>
                  <option>Plazo 2</option>
                </select>
              </div>
            </div>

            <div className="plan_general_right_column">
              <div className="plan_general_box plan_general_calculation_type">
                <h4 className="plan_general_title underline">
                  Tipo de Cálculo
                </h4>

                <div className="plan_general_calc_options">
                  <label>
                    Tradicional{" "}
                    <input
                      type="checkbox"
                      className="plan_general_custom_check"
                    />
                  </label>

                  <label>
                    Universal{" "}
                    <input
                      type="checkbox"
                      className="plan_general_custom_check"
                    />
                  </label>
                </div>
              </div>

              <div className="plan_general_box plan_general_group_currency">
                <div className="plan_general_inline_field">
                  <label>Grupo Plan:</label>
                  <select>
                    <option>cbmGrupoPlan</option>
                  </select>
                </div>

                <div className="plan_general_inline_field">
                  <label>Moneda:</label>
                  <select>
                    <option>cbm$MEX</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="plan_general_box plan_general_full_width">
            <div className="plan_general_inline_field">
              <label>Clientes Asociado:</label>
              <select>
                <option>cmbClientes</option>
              </select>
            </div>

            <div className="plan_general_inline_field">
              <label>Esquema de Aportación:</label>
              <select>
                <option>cmbEsquemas</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {activeTab === "emisor" && (
        <div className="plan_emisor_container">
          <div className="plan_emisor_grid">
            <div className="plan_field">
              <label>Compañía</label>
              <select>
                <option>Seleccione una opción</option>
              </select>
            </div>

            <div className="plan_field">
              <label>Escenario</label>
              <select>
                <option>Seleccione una opción</option>
              </select>
            </div>

            <div className="plan_field">
              <label>Tarifa RATEBOOK</label>
              <select>
                <option>Seleccione una opción</option>
              </select>
            </div>

            <div className="plan_field">
              <label>Inicio Vigencia</label>
              <input type="date" />
            </div>

            <div className="plan_field">
              <label>Fin Vigencia</label>
              <input type="date" />
            </div>

            <div className="plan_field">
              <label>Clave Comisión</label>
              <select>
                <option>Seleccione una opción</option>
              </select>
            </div>
          </div>
          <div className="plan_form_top">
            <div className="plan_field">
              <input type="text" placeholder="Recargo Fijo:" />
            </div>

            <div className="plan_field">
              <input type="text" placeholder="Participación de Utilidades:" />
            </div>
          </div>

          <div className="plan_emisor_bottom_section">
            <div className="plan_emisor_box plan_emisor_checkbox_group">
              <label>
                <input
                  type="checkbox"
                  checked={indicadorActivo}
                  onChange={(e) => {
                    setIndicadorActivo(e.target.checked);
                    if (!e.target.checked) {
                      // limpia los dependientes si se desmarca el principal
                      setFormData({
                        ...formData,
                        mes: false,
                        porcentaje: false,
                      });
                    }
                  }}
                />{" "}
                Indicador Incremento
              </label>
              <label style={{ opacity: indicadorActivo ? 1 : 0.4 }}>
                <input
                  type="checkbox"
                  disabled={!indicadorActivo}
                  onChange={(e) =>
                    setFormData({ ...formData, mes: e.target.checked })
                  }
                />{" "}
                Mes
              </label>
              <label style={{ opacity: indicadorActivo ? 1 : 0.4 }}>
                <input
                  type="checkbox"
                  disabled={!indicadorActivo}
                  onChange={(e) =>
                    setFormData({ ...formData, porcentaje: e.target.checked })
                  }
                />{" "}
                Porcentaje
              </label>
            </div>

            <div className="plan_emisor_box plan_emisor_right_box">
              <div className="plan_emisor_row_fields">
                <div className="plan_field">
                  <label>Abreviatura Dos</label>
                  <select>
                    <option>Seleccione una opción</option>
                  </select>
                </div>

                <div className="plan_field">
                  <label>Abreviatura bTVG</label>
                  <select>
                    <option>Seleccione una opción</option>
                  </select>
                </div>
              </div>

              <div className="plan_emisor_checkbox_inline">
                <label>
                  <input type="checkbox" /> Hombre Clave
                </label>
                <label>
                  <input type="checkbox" /> Porvenirisk
                </label>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* BOTONES */}

      <div className="plan_actions">
        <button className="plan_btn_primary">Guardar</button>
        <button className="plan_btn_secondary">Cancelar</button>
      </div>
    </div>
  );
}

export default FormGenerarPlanes;
