// Modal: Agregar Tipo Beneficio
import { useState } from "react";

export function ModalAgregarTipoBeneficio({ onClose, onSave }) {
  const [form, setForm] = useState({
    tipo_beneficio: "", abreviatura_tipo_beneficio: "",
    descripcion: "", secuencia: "", activo: 1,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? (checked ? 1 : 0) : value }));
  };

  return (
    <div className="modal_overlay">
      <div className="modal">

        <h2>Agregar Tipo Beneficio</h2>

        <input name="tipo_beneficio" placeholder="Tipo" className="modal_input" value={form.tipo_beneficio} onChange={handleChange} />
        <input name="abreviatura_tipo_beneficio" placeholder="Abreviatura" className="modal_input" value={form.abreviatura_tipo_beneficio} onChange={handleChange} />
        <input name="descripcion" placeholder="Descripción" className="modal_input" value={form.descripcion} onChange={handleChange} />
        <input name="secuencia" placeholder="Secuencia" className="modal_input" value={form.secuencia} onChange={handleChange} />

        <div className="switch_container">
          <input type="checkbox" name="activo" checked={form.activo === 1} onChange={handleChange} />
          <span>Activo</span>
        </div>

        <div className="modal_buttons">
          <button onClick={onClose} className="btn_cancel">Cancelar</button>
          <button onClick={() => onSave && onSave(form)} className="btn_save">Guardar</button>
        </div>

      </div>
    </div>
  );
}
