// Modal: Editar Moneda
import { useState } from "react";

export function ModalEditarMoneda({ item, onClose, onSave }) {
  const [form, setForm] = useState({
    clave_moneda: item.clave_moneda || "",
    nombre_moneda: item.nombre_moneda || "",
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

        <h2>Editar Moneda</h2>

        <input className="modal_input" name="clave_moneda" defaultValue={form.clave_moneda} onChange={handleChange} />
        <input className="modal_input" name="nombre_moneda" defaultValue={form.nombre_moneda} onChange={handleChange} />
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
