// Modal: Editar Rol
import { useState } from "react";

export function ModalEditarRol({ item, onClose, onSave }) {
  const [form, setForm] = useState({ nombre_rol: item.nombre_rol || "" });

  return (
    <div className="modal_overlay">
      <div className="modal">

        <h2>Editar Rol</h2>

        <input
          defaultValue={form.nombre_rol}
          className="modal_input"
          name="nombre_rol"
          onChange={(e) => setForm({ nombre_rol: e.target.value })}
        />

        <div className="modal_buttons">
          <button className="btn_cancel" onClick={onClose}>Cancelar</button>
          <button className="btn_save" onClick={() => onSave && onSave(form)}>Guardar cambios</button>
        </div>

      </div>
    </div>
  );
}
