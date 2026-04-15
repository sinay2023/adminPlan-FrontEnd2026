// Modal: Agregar Beneficio
import { useState } from "react";

export function ModalAgregarBeneficios({ onClose, onSave, tiposBeneficio = [], beneficiosPadre = [], lineasNegocio = [] }) {
  const [form, setForm] = useState({
    id_beneficio_padre: "", id_tipo_beneficio: "", id_linea_negocio: "",
    abreviatura_beneficio: "", nombre_beneficio: "", descripcion: "",
    secuencia: "", activo: 1,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? (checked ? 1 : 0) : value }));
  };

  return (
    <div className="modal_overlay">
      <div className="modal">

        <h2>Agregar Beneficio</h2>

        <select className="modal_input" name="id_beneficio_padre" value={form.id_beneficio_padre} onChange={handleChange}>
          <option value="">Seleccione beneficio padre</option>
          {beneficiosPadre.map((b) => (
            <option key={b.id} value={b.id}>{b.nombre_beneficio_padre}</option>
          ))}
        </select>

        <select className="modal_input" name="id_tipo_beneficio" value={form.id_tipo_beneficio} onChange={handleChange}>
          <option value="">Seleccione tipo de beneficio</option>
          {tiposBeneficio.map((t) => (
            <option key={t.id} value={t.id}>{t.tipo_beneficio}</option>
          ))}
        </select>

        <select className="modal_input" name="id_linea_negocio" value={form.id_linea_negocio} onChange={handleChange}>
          <option value="">Seleccione línea de negocio</option>
          {lineasNegocio.map((l) => (
            <option key={l.id} value={l.id}>{l.clave_linea_negocio} — {l.linea_negocio}</option>
          ))}
        </select>

        <input className="modal_input" name="abreviatura_beneficio" placeholder="Abreviatura" value={form.abreviatura_beneficio} onChange={handleChange} />
        <input className="modal_input" name="nombre_beneficio" placeholder="Nombre Beneficio" value={form.nombre_beneficio} onChange={handleChange} />
        <input className="modal_input" name="descripcion" placeholder="Descripción" value={form.descripcion} onChange={handleChange} />
        <input className="modal_input" name="secuencia" placeholder="Secuencia" value={form.secuencia} onChange={handleChange} />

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
