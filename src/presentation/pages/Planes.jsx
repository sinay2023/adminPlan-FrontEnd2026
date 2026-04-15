// Vista de Planes (usuario)
// Muestra la tabla de planes y el formulario con diseño de tabs (igual que generar-planes).
// Ruta: /planes

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { Footer } from "../components/Footer";

import { usePlanes } from "../hooks/usePlanes";
import { TablaPlanes } from "../components/TablaPlanes";

export function Planes() {
  const {
    // Vista / navegación
    vista,
    step,
    setStep,
    goToFormulario,
    goToTabla,

    // Tabla
    data,
    loading,
    error,
    currentPage,
    totalPages,
    setCurrentPage,
    search,
    setSearch,

    // Formulario
    formData,
    handleChange,
    handleGuardar,
    loadingCatalogos,

    // Catálogos
    productos,
    tiposPlanes,
    tiposCalculo,
    gruposPlanes,
    monedas,
    clientes,
    esquemas,
    beneficios,
    tiposBeneficio,
    beneficiosPadre,
    beneficioSeleccionado,
  } = usePlanes();

  return (
    <div className="plan_container">
      <div className="plan_layout">

        <Sidebar />

        <main className="plan_main">
          <div className="plan_content_wrapper">

            <Header />

            {/* ── TABLA DE PLANES ─────────────────────────────── */}
            {vista === "tabla" && (
              <>
                {loading && <p style={{ textAlign: "center" }}>Cargando...</p>}
                {error && <p style={{ textAlign: "center", color: "red" }}>{error}</p>}
                <TablaPlanes
                  data={data}
                  search={search}
                  setSearch={setSearch}
                  onNuevo={goToFormulario}
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </>
            )}

            {/* ── FORMULARIO (diseño generar-planes con tabs) ─── */}
            {vista === "formulario" && (
              <div className="plan_card">

                <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
                  <button className="btn_back" onClick={goToTabla}>← Volver</button>
                  <h2>Nuevo Plan</h2>
                </div>

                {loadingCatalogos ? (
                  <p style={{ textAlign: "center" }}>Cargando catálogos...</p>
                ) : (
                  <div className="plan_general_container">

                    {/* TOP: Producto y Tipo de Plan */}
                    <div className="plan_form_top">
                      <div className="plan_field">
                        <select
                          name="id_tipo_producto"
                          value={formData.id_tipo_producto}
                          onChange={handleChange}
                        >
                          <option value="">Seleccione el producto — Descripción</option>
                          {productos.map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.nombre_tipo_producto} — {p.descripcion_producto ?? ""}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="plan_field">
                        <select
                          name="id_tipo_plan"
                          value={formData.id_tipo_plan}
                          onChange={handleChange}
                        >
                          <option value="">Seleccione un plan — Descripción</option>
                          {tiposPlanes.map((t) => (
                            <option key={t.id} value={t.id}>
                              {t.nombre_tipo_plan} — {t.descripcion_tipo_plan ?? ""}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* TABS */}
                    <div className="plan_tabs">
                      <button
                        className={`plan_tab ${step === 1 ? "active" : ""}`}
                        onClick={() => setStep(1)}
                      >
                        General
                      </button>
                      <button
                        className={`plan_tab ${step === 2 ? "active" : ""}`}
                        onClick={() => setStep(2)}
                      >
                        Beneficios
                      </button>
                      <button
                        className={`plan_tab ${step === 3 ? "active" : ""}`}
                        onClick={() => setStep(3)}
                      >
                        Emisor
                      </button>
                    </div>

                    {/* ── TAB GENERAL ───────────────────────────── */}
                    {step === 1 && (
                      <div className="plan_general_container">
                        <div className="plan_general_top_row">

                          {/* Valores de aceptación */}
                          <div className="plan_general_box plan_general_acceptance_values">
                            <h4 className="plan_general_title underline">Valores de aceptación</h4>
                            <div className="plan_general_acceptance_grid">
                              <div></div>
                              <div className="plan_general_grid_header">Mínimo</div>
                              <div className="plan_general_grid_header">Máximo</div>

                              <span>Edad:</span>
                              <input
                                className="modal_input"
                                type="number"
                                name="edad_minima"
                                value={formData.edad_minima}
                                onChange={handleChange}
                                placeholder="Ej. 1"
                                min="0"
                              />
                              <input
                                className="modal_input"
                                type="number"
                                name="edad_maxima"
                                value={formData.edad_maxima}
                                onChange={handleChange}
                                placeholder="Ej. 65"
                                min="0"
                              />

                              <span>Plazo:</span>
                              <input
                                className="modal_input"
                                type="number"
                                name="plazo_minimo"
                                value={formData.plazo_minimo}
                                onChange={handleChange}
                                placeholder="Ej. 5"
                                min="0"
                              />
                              <input
                                className="modal_input"
                                type="number"
                                name="plazo_maximo"
                                value={formData.plazo_maximo}
                                onChange={handleChange}
                                placeholder="Ej. 30"
                                min="0"
                              />
                            </div>
                          </div>

                          {/* Tipo de Cálculo + Grupo Plan / Moneda */}
                          <div className="plan_general_right_column">
                            <div className="plan_general_box plan_general_calculation_type">
                              <h4 className="plan_general_title underline">Tipo de Cálculo</h4>
                              <div className="plan_general_calc_options">
                                <select
                                  name="id_tipo_calculo"
                                  value={formData.id_tipo_calculo}
                                  onChange={handleChange}
                                >
                                  <option value="">Seleccione tipo de cálculo</option>
                                  {tiposCalculo.map((c) => (
                                    <option key={c.id} value={c.id}>
                                      {c.tipo_calculo ?? c.id}
                                    </option>
                                  ))}
                                </select>
                              </div>
                            </div>

                            <div className="plan_general_box plan_general_group_currency">
                              <div className="plan_general_inline_field">
                                <label>Grupo Plan:</label>
                                <select
                                  name="id_administracion_plan"
                                  value={formData.id_administracion_plan}
                                  onChange={handleChange}
                                >
                                  <option value="">cbmGrupoPlan</option>
                                  {gruposPlanes.map((g) => (
                                    <option key={g.id} value={g.id}>
                                      {g.tipo_administracion_plan ?? g.id}
                                    </option>
                                  ))}
                                </select>
                              </div>
                              <div className="plan_general_inline_field">
                                <label>Moneda:</label>
                                <select
                                  name="id_moneda"
                                  value={formData.id_moneda}
                                  onChange={handleChange}
                                >
                                  <option value="">cbm$MEX</option>
                                  {monedas.map((m) => (
                                    <option key={m.id} value={m.id}>
                                      {m.clave_moneda} — {m.nombre_moneda}
                                    </option>
                                  ))}
                                </select>
                              </div>
                            </div>
                          </div>

                        </div>

                        {/* Clientes y Esquema */}
                        <div className="plan_general_box plan_general_full_width">
                          <div className="plan_general_inline_field">
                            <label>Clientes Asociado:</label>
                            <select
                              name="id_cliente"
                              value={formData.id_cliente}
                              onChange={handleChange}
                            >
                              <option value="">cmbClientes</option>
                              {clientes.map((c) => (
                                <option key={c.id} value={c.id}>
                                  {c.nombre_cliente ?? c.id}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="plan_general_inline_field">
                            <label>Esquema de Aportación:</label>
                            <select
                              name="id_esquema_aportacion"
                              value={formData.id_esquema_aportacion}
                              onChange={handleChange}
                            >
                              <option value="">cmbEsquemas</option>
                              {esquemas.map((e) => (
                                <option key={e.id} value={e.id}>
                                  {e.nombre_aportacion ?? e.id}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* ── TAB BENEFICIOS ────────────────────────── */}
                    {step === 2 && (
                      <div className="plan_general_container">

                        <div className="plan_general_box plan_general_full_width">
                          <h4 className="plan_general_title underline">Seleccionar Beneficio</h4>

                          <div className="plan_general_inline_field">
                            <label>Abreviatura Beneficio:</label>
                            <select
                              name="id_beneficio"
                              value={formData.id_beneficio}
                              onChange={handleChange}
                            >
                              <option value="">Seleccione por abreviatura</option>
                              {beneficios.map((b) => (
                                <option key={b.id} value={b.id}>
                                  {b.abreviatura_beneficio}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div className="plan_general_inline_field">
                            <label>Nombre:</label>
                            <select
                              name="id_beneficio"
                              value={formData.id_beneficio}
                              onChange={handleChange}
                            >
                              <option value="">Seleccione por nombre</option>
                              {beneficios.map((b) => (
                                <option key={b.id} value={b.id}>
                                  {b.nombre_beneficio}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div className="plan_general_inline_field">
                            <label>Descripción:</label>
                            <input
                              className="modal_input"
                              type="text"
                              readOnly
                              value={beneficioSeleccionado?.descripcion_benefecio ?? ""}
                              placeholder="Se llena al seleccionar un beneficio"
                            />
                          </div>
                        </div>

                        <div className="plan_general_box plan_general_full_width">
                          <div className="plan_general_inline_field">
                            <label>Tipo de Beneficio:</label>
                            <select
                              name="id_tipo_beneficio"
                              value={formData.id_tipo_beneficio}
                              onChange={handleChange}
                            >
                              <option value="">Seleccione tipo de beneficio</option>
                              {tiposBeneficio.map((t) => (
                                <option key={t.id} value={t.id}>
                                  {t.tipo_beneficio ?? t.id}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div className="plan_general_inline_field">
                            <label>Beneficio Padre:</label>
                            <select
                              name="id_beneficio_padre"
                              value={formData.id_beneficio_padre}
                              onChange={handleChange}
                            >
                              <option value="">Seleccione beneficio padre</option>
                              {beneficiosPadre.map((bp) => (
                                <option key={bp.id} value={bp.id}>
                                  {bp.nombre_beneficio_padre ?? bp.id}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                      </div>
                    )}

                    {/* ── TAB EMISOR ────────────────────────────── */}
                    {step === 3 && (
                      <div className="plan_emisor_container" style={{ textAlign: "center", padding: "2rem" }}>
                        <p style={{ color: "#888" }}>Esta sección está en desarrollo.</p>
                      </div>
                    )}

                    {/* BOTONES */}
                    {step === 1 && (
                      <div className="plan_actions">
                        <button className="plan_btn_primary" onClick={() => setStep(2)}>
                          Siguiente
                        </button>
                        <button className="plan_btn_secondary" onClick={goToTabla}>
                          Cancelar
                        </button>
                      </div>
                    )}
                    {step === 2 && (
                      <div className="plan_actions">
                        <button className="plan_btn_primary" onClick={handleGuardar}>
                          Guardar
                        </button>
                        <button className="plan_btn_secondary" onClick={goToTabla}>
                          Cancelar
                        </button>
                      </div>
                    )}

                  </div>
                )}

              </div>
            )}

          </div>
        </main>

      </div>

      <Footer />
    </div>
  );
}

export default Planes;
