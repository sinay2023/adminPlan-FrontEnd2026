// Modal: Editar Beneficio Padre
import { useState } from "react";

export function ModalEditarBeneficioPadre({ item, onClose, onSave, tiposBeneficio = [] }) {
  const [form, setForm] = useState({
    nombre_beneficio_padre: item.nombre_beneficio_padre || "",
    descripcion: item.descripcion || "",
    secuencia: item.secuencia || "",
    id_tipo_beneficio: item.id_tipo_beneficio || "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="modal_overlay">
      <div className="modal">

        <h2>Editar Beneficio Padre</h2>

        <input className="modal_input" name="nombre_beneficio_padre" value={form.nombre_beneficio_padre} placeholder="Nombre beneficio" onChange={handleChange} />
        <input className="modal_input" name="descripcion" value={form.descripcion} placeholder="Descripción" onChange={handleChange} />
        <input className="modal_input" name="secuencia" value={form.secuencia} placeholder="Secuencia" onChange={handleChange} />

        <select className="modal_input" name="id_tipo_beneficio" value={form.id_tipo_beneficio} onChange={handleChange}>
          <option value="">Seleccione tipo de beneficio</option>
          {tiposBeneficio.map((t) => (
            <option key={t.id} value={t.id}>{t.tipo_beneficio}</option>
          ))}
        </select>

        <div className="modal_buttons">
          <button className="btn_cancel" onClick={onClose}>Cancelar</button>
          <button className="btn_save" onClick={() => onSave && onSave(form)}>Guardar cambios</button>
        </div>

      </div>
    </div>
  );
}
