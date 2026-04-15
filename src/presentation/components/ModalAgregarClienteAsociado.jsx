// Modal: Agregar Cliente Asociado
import { useState } from "react";

export function ModalAgregarClienteAsociado({ onClose, onSave, roles = [] }) {
  const [form, setForm] = useState({ id_rol: "", nombre_cliente: "", descripcion: "", activo: 1 });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? (checked ? 1 : 0) : value }));
  };

  return (
    <div className="modal_overlay">
      <div className="modal">

        <h2>Agregar Cliente Asociado</h2>

        <select className="modal_input" name="id_rol" value={form.id_rol} onChange={handleChange}>
          <option value="">Seleccione un rol</option>
          {roles.map((r) => (
            <option key={r.id} value={r.id}>{r.nombre_rol}</option>
          ))}
        </select>

        <input className="modal_input" name="nombre_cliente" placeholder="Nombre cliente" value={form.nombre_cliente} onChange={handleChange} />
        <input className="modal_input" name="descripcion" placeholder="Descripción" value={form.descripcion} onChange={handleChange} />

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
