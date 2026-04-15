// Modal: Editar Esquema de Aportación
import { useState } from "react";

export function ModalEditarEsquemaAportacion({ item, onClose, onSave }) {
  const [form, setForm] = useState({
    nombre_aportacion: item.nombre_aportacion || "",
    descripcion: item.descripcion || "",
    activo: item.activo ?? 1,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? (checked ? 1 : 0) : value }));
  };

  return (
    <div className="modal_overlay">
      <div className="modal">

        <h2>Editar Esquema de Aportación</h2>

        <input className="modal_input" name="nombre_aportacion" defaultValue={form.nombre_aportacion} onChange={handleChange} />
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
          <button className="btn_cancel" onClick={onClose}>Cancelar</button>
          <button className="btn_save" onClick={() => onSave && onSave(form)}>Guardar cambios</button>
        </div>

      </div>
    </div>
  );
}
