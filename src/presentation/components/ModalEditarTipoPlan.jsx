// Modal: Editar Tipo de Plan
import { useState } from "react";

export function ModalEditarTipoPlan({ item, onClose, onSave, lineasNegocio = [] }) {
  const [form, setForm] = useState({
    nombre_tipo_plan: item.nombre_tipo_plan || "",
    descripcion: item.descripcion || "",
    activo: item.activo ?? 1,
    id_linea_negocio: item.id_linea_negocio || "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? (checked ? 1 : 0) : value }));
  };

  return (
    <div className="modal_overlay">
      <div className="modal">

        <h2>Editar Tipo de Plan</h2>

        <input className="modal_input" name="nombre_tipo_plan" value={form.nombre_tipo_plan} onChange={handleChange} />
        <input className="modal_input" name="descripcion" value={form.descripcion} onChange={handleChange} />

        <select className="modal_input" name="id_linea_negocio" value={form.id_linea_negocio} onChange={handleChange}>
          <option value="">Seleccione línea de negocio</option>
          {lineasNegocio.map((l) => (
            <option key={l.id} value={l.id}>
              {l.clave_linea_negocio} — {l.linea_negocio ?? ""}
            </option>
          ))}
        </select>

        <div className="switch_container">
          <label className="switch">
            <input type="checkbox" name="activo" checked={form.activo === 1} onChange={handleChange} />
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
