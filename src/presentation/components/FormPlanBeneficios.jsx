// Formulario - Paso 2: Beneficios
// Al seleccionar un Beneficio, se auto-rellenan Tipo de Beneficio y Beneficio Padre

export function FormPlanBeneficios({
  formData,
  handleChange,
  handleGuardar,
  handleAnterior,
  // Catálogos
  beneficios,
  tiposBeneficio,
  beneficiosPadre,
  beneficioSeleccionado,
}) {
  return (
    <div className="plan_general_container">

      {/* ── SELECCIÓN DE BENEFICIO ────────────────────────────── */}
      <div className="plan_general_box plan_general_full_width">
        <h4 className="plan_general_title underline">Seleccionar Beneficio</h4>

        {/* Abreviatura Beneficio */}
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

        {/* Nombre (auto desde beneficio seleccionado) */}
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

        {/* Descripción (auto desde beneficio seleccionado) */}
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

      {/* ── TIPO DE BENEFICIO Y BENEFICIO PADRE ──────────────── */}
      <div className="plan_general_box plan_general_full_width">

        {/* Tipo de Beneficio */}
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

        {/* Beneficio Padre */}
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

      {/* ── BOTONES ───────────────────────────────────────────── */}
      <div className="plan_actions">
        <button className="plan_btn_secondary" onClick={handleAnterior}>
          ← Anterior
        </button>
        <button className="plan_btn_primary" onClick={handleGuardar}>
          Guardar
        </button>
      </div>

    </div>
  );
}

export default FormPlanBeneficios;
