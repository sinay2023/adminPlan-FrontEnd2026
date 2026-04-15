// Formulario - Paso 1: General
// Todos los selects se recuperan de la API a través de usePlanes (props)

export function FormPlanGeneral({
  formData,
  handleChange,
  handleSiguiente,
  onCancelar,
  // Catálogos
  productos,
  tiposPlanes,
  tiposCalculo,
  gruposPlanes,
  monedas,
  clientes,
  esquemas,
  loadingCatalogos,
}) {
  if (loadingCatalogos) {
    return <p style={{ textAlign: "center" }}>Cargando catálogos...</p>;
  }

  return (
    <div className="plan_general_container">

      {/* ── TOP: Producto y Tipo de Plan ─────────────────────── */}
      <div className="plan_form_top">

        <div className="plan_field">
          <label>Producto</label>
          <select
            name="id_tipo_producto"
            value={formData.id_tipo_producto}
            onChange={handleChange}
          >
            <option value="">Seleccione el producto</option>
            {productos.map((p) => (
              <option key={p.id} value={p.id}>
                {p.nombre_tipo_producto} — {p.descripcion_producto ?? ""}
              </option>
            ))}
          </select>
        </div>

        <div className="plan_field">
          <label>Tipo de Plan</label>
          <select
            name="id_tipo_plan"
            value={formData.id_tipo_plan}
            onChange={handleChange}
            required
          >
            <option value="">Seleccione un tipo de plan</option>
            {tiposPlanes.map((t) => (
              <option key={t.id} value={t.id}>
                {t.nombre_tipo_plan} — {t.descripcion_tipo_plan ?? ""}
              </option>
            ))}
          </select>
        </div>

      </div>

      {/* ── CONTENIDO GENERAL ────────────────────────────────── */}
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
                <option value="">Seleccione grupo plan</option>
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
                <option value="">Seleccione moneda</option>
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

      {/* ── CLIENTES Y ESQUEMA ────────────────────────────────── */}
      <div className="plan_general_box plan_general_full_width">

        <div className="plan_general_inline_field">
          <label>Clientes Asociado:</label>
          <select
            name="id_cliente"
            value={formData.id_cliente}
            onChange={handleChange}
          >
            <option value="">Seleccione cliente</option>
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
            <option value="">Seleccione esquema</option>
            {esquemas.map((e) => (
              <option key={e.id} value={e.id}>
                {e.nombre_aportacion ?? e.id}
              </option>
            ))}
          </select>
        </div>

      </div>

      {/* ── BOTONES ───────────────────────────────────────────── */}
      <div className="plan_actions">
        <button className="plan_btn_primary" onClick={handleSiguiente}>
          Siguiente
        </button>
        <button className="plan_btn_secondary" onClick={onCancelar}>
          Cancelar
        </button>
      </div>

    </div>
  );
}

export default FormPlanGeneral;
