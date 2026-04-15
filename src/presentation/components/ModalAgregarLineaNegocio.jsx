// Modal: Agregar Línea de Negocio
// Recibe: onClose (cerrar), onSave(formData) (guardar en backend)

import { useState } from "react";

export function ModalAgregarLineaNegocio({ onClose, onSave }) {
  const [form, setForm] = useState({ clave: "", nombre: "", descripcion: "", activo: 1 });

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

        <h2>Agregar Línea de Negocio</h2>

        <input className="modal_input" name="clave" placeholder="Clave" value={form.clave} onChange={handleChange} />
        <input className="modal_input" name="nombre" placeholder="Nombre" value={form.nombre} onChange={handleChange} />
        <input className="modal_input" name="descripcion" placeholder="Descripción" value={form.descripcion} onChange={handleChange} />

        <div className="switch_container">
          <label className="switch">
            <input type="checkbox" name="activo" checked={form.activo === 1} onChange={handleChange} />
            <span className="slider"></span>
          </label>
          <span className="switch_label">Activo</span>
        </div>

        <div className="modal_buttons">
          <button className="btn_cancel" onClick={onClose}>
            Cancelar
          </button>

          <button className="btn_save" onClick={handleSubmit}>
            Guardar
          </button>
        </div>

      </div>
    </div>
  );
}
