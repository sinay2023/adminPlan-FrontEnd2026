// Modal: Editar Valor de Aceptación
// NOTA: Pendiente de endpoint en backend
import { useState } from "react";

export function ModalEditarValorAceptacion({ item, onClose, onSave }) {
  const [form, setForm] = useState({
    edad_minima: item.edad_minima || "",
    edad_maxima: item.edad_maxima || "",
    plazo_minimo: item.plazo_minimo || "",
    plazo_maximo: item.plazo_maximo || "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="modal_overlay">
      <div className="modal">

        <h2>Editar Valor de Aceptación</h2>

        {/* EDAD MÍNIMA */}
        <div className="modal_field">
          <label>Edad mínima</label>
          <input className="modal_input" name="edad_minima" defaultValue={form.edad_minima} onChange={handleChange} />
        </div>

        {/* EDAD MÁXIMA */}
        <div className="modal_field">
          <label>Edad máxima</label>
          <input className="modal_input" name="edad_maxima" defaultValue={form.edad_maxima} onChange={handleChange} />
        </div>

        {/* PLAZO MÍNIMO */}
        <div className="modal_field">
          <label>Plazo mínimo</label>
          <input className="modal_input" name="plazo_minimo" defaultValue={form.plazo_minimo} onChange={handleChange} />
        </div>

        {/* PLAZO MÁXIMO */}
        <div className="modal_field">
          <label>Plazo máximo</label>
          <input className="modal_input" name="plazo_maximo" defaultValue={form.plazo_maximo} onChange={handleChange} />
        </div>

        {/* BOTONES */}
        <div className="modal_buttons">
          <button className="btn_cancel" onClick={onClose}>Cancelar</button>
          <button className="btn_save" onClick={() => onSave && onSave(form)}>Guardar cambios</button>
        </div>

      </div>
    </div>
  );
}
