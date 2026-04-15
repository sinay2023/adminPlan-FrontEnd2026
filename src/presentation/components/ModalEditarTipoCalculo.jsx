// Modal: Editar Tipo de Cálculo
import { useState } from "react";

export function ModalEditarTipoCalculo({ item, onClose, onSave }) {
  const [form, setForm] = useState({
    tipo_calculo: item.tipo_calculo || "",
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

        <h2>Editar Tipo de Cálculo</h2>

        <input className="modal_input" name="tipo_calculo" defaultValue={form.tipo_calculo} placeholder="Tipo de cálculo" onChange={handleChange} />
        <input className="modal_input" name="descripcion" defaultValue={form.descripcion} placeholder="Descripción" onChange={handleChange} />

        {/* SWITCH ACTIVO */}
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
