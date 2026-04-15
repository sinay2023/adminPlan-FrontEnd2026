// Modal: Editar Grupo Plan (backend: AdministracionPlan)
import { useState } from "react";

export function ModalEditarGrupoPlan({ item, onClose, onSave }) {
  const [form, setForm] = useState({
    nombre_grupo_plan: item.nombre_grupo_plan || "",
    campo_1: item.campo_1 || "",
    activo: item.activo ?? 1,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? (checked ? 1 : 0) : value }));
  };

  return (
    <div className="modal_overlay">
      <div className="modal">

        <h2>Editar Grupo Plan</h2>

        <input className="modal_input" name="nombre_grupo_plan" defaultValue={form.nombre_grupo_plan} onChange={handleChange} />

        {/* CAMPOS VACÍOS (CONTROL FUTURO) */}
        <input className="modal_input" name="campo_1" defaultValue={form.campo_1} placeholder="Campo control 1" onChange={handleChange} />

        <div className="switch_container">
          <label className="switch">
            <input type="checkbox" name="activo" defaultChecked={form.activo === 1} onChange={handleChange} />
            <span className="slider"></span>
          </label>

          <span className="switch_label">
            {form.activo === 1 ? "Activo" : "Inactivo"}
          </span>
        </div>

        <div className="modal_buttons">
          <button className="btn_cancel" onClick={onClose}>Cancelar</button>
          <button className="btn_save" onClick={() => onSave && onSave(form)}>Guardar cambios</button>
        </div>

      </div>
    </div>
  );
}
