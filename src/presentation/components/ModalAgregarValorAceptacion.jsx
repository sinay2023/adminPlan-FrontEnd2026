// Modal: Agregar Valor de Aceptación
// NOTA: Pendiente de endpoint en backend
import { useState } from "react";

export function ModalAgregarValorAceptacion({ onClose, onSave }) {
  const [form, setForm] = useState({ edad_minima: "", edad_maxima: "", plazo_minimo: "", plazo_maximo: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="modal_overlay">
      <div className="modal">

        <h2>Agregar Valor de Aceptación</h2>

        <input className="modal_input" name="edad_minima" placeholder="Edad mínima" value={form.edad_minima} onChange={handleChange} />
        <input className="modal_input" name="edad_maxima" placeholder="Edad máxima" value={form.edad_maxima} onChange={handleChange} />
        <input className="modal_input" name="plazo_minimo" placeholder="Plazo mínimo" value={form.plazo_minimo} onChange={handleChange} />
        <input className="modal_input" name="plazo_maximo" placeholder="Plazo máximo" value={form.plazo_maximo} onChange={handleChange} />

        <div className="modal_buttons">
          <button className="btn_cancel" onClick={onClose}>Cancelar</button>
          <button className="btn_save" onClick={() => onSave && onSave(form)}>Guardar</button>
        </div>

      </div>
    </div>
  );
}
