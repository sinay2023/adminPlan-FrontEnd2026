// Modal: Agregar Rol
import { useState } from "react";

export function ModalAgregarRol({ onClose, onSave }) {
  const [form, setForm] = useState({ nombre_rol: "" });

  return (
    <div className="modal_overlay">
      <div className="modal">

        <h2>Agregar Rol</h2>

        <input
          placeholder="Nombre del rol"
          className="modal_input"
          name="nombre_rol"
          value={form.nombre_rol}
          onChange={(e) => setForm({ nombre_rol: e.target.value })}
        />

        <div className="modal_buttons">
          <button className="btn_cancel" onClick={onClose}>Cancelar</button>
          <button className="btn_save" onClick={() => onSave && onSave(form)}>Guardar</button>
        </div>

      </div>
    </div>
  );
}
