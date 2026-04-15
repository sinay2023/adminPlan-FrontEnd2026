// Modal: Agregar Grupo Plan (backend: AdministracionPlan)
import { useState } from "react";

export function ModalAgregarGrupoPlan({ onClose, onSave }) {
  const [form, setForm] = useState({ nombre_grupo_plan: "", campo_1: "", activo: 1 });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? (checked ? 1 : 0) : value }));
  };

  return (
    <div className="modal_overlay">
      <div className="modal">

        <h2>Agregar Grupo Plan</h2>

        <input className="modal_input" name="nombre_grupo_plan" placeholder="Nombre grupo plan" value={form.nombre_grupo_plan} onChange={handleChange} />
        <input className="modal_input" name="campo_1" placeholder="Campo control 1" value={form.campo_1} onChange={handleChange} />

        <div className="switch_container">
          <label className="switch">
            <input type="checkbox" name="activo" checked={form.activo === 1} onChange={handleChange} />
            <span className="slider"></span>
          </label>
          <span className="switch_label">Activo</span>
        </div>

        <div className="modal_buttons">
          <button className="btn_cancel" onClick={onClose}>Cancelar</button>
          <button className="btn_save" onClick={() => onSave && onSave(form)}>Guardar</button>
        </div>

      </div>
    </div>
  );
}
