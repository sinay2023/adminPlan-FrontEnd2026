// Modal: Editar Beneficio
import { useState } from "react";

export function ModalEditarBeneficios({ item, onClose, onSave, tiposBeneficio = [], beneficiosPadre = [], lineasNegocio = [] }) {
  const [form, setForm] = useState({
    id_beneficio_padre: item.id_beneficio_padre || "",
    id_tipo_beneficio: item.id_tipo_beneficio || "",
    id_linea_negocio: item.id_linea_negocio || "",
    abreviatura_beneficio: item.abreviatura_beneficio || "",
    nombre_beneficio: item.nombre_beneficio || "",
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

        <h2>Editar Beneficio</h2>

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

        <input className="modal_input" name="abreviatura_beneficio" value={form.abreviatura_beneficio} onChange={handleChange} />
        <input className="modal_input" name="nombre_beneficio" value={form.nombre_beneficio} onChange={handleChange} />
        <input className="modal_input" name="descripcion" value={form.descripcion} onChange={handleChange} />
        <input className="modal_input" name="secuencia" value={form.secuencia} onChange={handleChange} />

        <div className="switch_container">
          <label className="switch">
            <input type="checkbox" name="activo" checked={form.activo === 1} onChange={handleChange} />
            <span className="slider"></span>
          </label>
          <span className="switch_label">{form.activo === 1 ? "Activo" : "Inactivo"}</span>
        </div>

        <div className="modal_buttons">
          <button className="btn_cancel" onClick={onClose}>Cancelar</button>
          <button className="btn_save" onClick={() => onSave && onSave(form)}>Guardar cambios</button>
        </div>

      </div>
    </div>
  );
}
