// Modal: Editar Tipo Beneficio
import { useState } from "react";

export function ModalEditarTipoBeneficio({ item, onClose, onSave }) {
  const [form, setForm] = useState({
    tipo_beneficio: item.tipo_beneficio || "",
    abreviatura_tipo_beneficio: item.abreviatura_tipo_beneficio || "",
    descripcion: item.descripcion || "",
    secuencia: item.secuencia || "",
    activo: item.activo ?? 1,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? (checked ? 1 : 0) : value }));
  };

  return (
    <div className="modal_overlay">
      <div className="modal">

        <h2>Editar Tipo Beneficio</h2>

        <input name="tipo_beneficio" defaultValue={form.tipo_beneficio} onChange={handleChange} className="modal_input" />
        <input name="abreviatura_tipo_beneficio" defaultValue={form.abreviatura_tipo_beneficio} onChange={handleChange} className="modal_input" />
        <input name="descripcion" defaultValue={form.descripcion} onChange={handleChange} className="modal_input" />
        <input name="secuencia" defaultValue={form.secuencia} onChange={handleChange} className="modal_input" />

        <div className="switch_container">
          <input type="checkbox" name="activo" defaultChecked={form.activo === 1} onChange={handleChange} />
          <span>{form.activo === 1 ? "Activo" : "Inactivo"}</span>
        </div>

        <div className="modal_buttons">
          <button onClick={onClose} className="btn_cancel">Cancelar</button>
          <button onClick={() => onSave && onSave(form)} className="btn_save">Guardar</button>
        </div>

      </div>
    </div>
  );
}
