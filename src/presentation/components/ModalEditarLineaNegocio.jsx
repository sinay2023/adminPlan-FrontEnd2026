// Modal: Editar Línea de Negocio
// Recibe: item (datos actuales), onClose (cerrar), onSave(formData) (actualizar en backend)

import { useState } from "react";

export function ModalEditarLineaNegocio({ item, onClose, onSave }) {
  const [form, setForm] = useState({
    clave: item.clave || "",
    nombre: item.nombre || "",
    descripcion: item.descripcion || "",
    activo: item.activo ?? 1,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? (checked ? 1 : 0) : value }));
  };

  const handleSubmit = () => {
    if (onSave) onSave(form);
  };

  return (
    <div className="modal_overlay">
      <div className="modal">

        <h2>Editar Línea de Negocio</h2>

        <input className="modal_input" name="clave" defaultValue={form.clave} onChange={handleChange} />
        <input className="modal_input" name="nombre" defaultValue={form.nombre} onChange={handleChange} />
        <input className="modal_input" name="descripcion" defaultValue={form.descripcion} onChange={handleChange} />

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
          <button className="btn_cancel" onClick={onClose}>
            Cancelar
          </button>

          <button className="btn_save" onClick={handleSubmit}>
            Guardar cambios
          </button>
        </div>

      </div>
    </div>
  );
}
