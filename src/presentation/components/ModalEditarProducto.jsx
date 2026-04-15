// Modal: Editar Producto (backend: TipoProducto)
import { useState } from "react";

export function ModalEditarProducto({ item, onClose, onSave, tiposCalculo = [], lineasNegocio = [] }) {
  const [form, setForm] = useState({
    nombre_producto: item.nombre_producto || "",
    descripcion: item.descripcion || "",
    activo: item.activo ?? 1,
    id_tipo_calculo: item.id_tipo_calculo || "",
    id_linea_negocio: item.id_linea_negocio || "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? (checked ? 1 : 0) : value }));
  };

  return (
    <div className="modal_overlay">
      <div className="modal">

        <h2>Editar Producto</h2>

        <input className="modal_input" name="nombre_producto" value={form.nombre_producto} onChange={handleChange} />
        <input className="modal_input" name="descripcion" value={form.descripcion} onChange={handleChange} />

        <select className="modal_input" name="id_tipo_calculo" value={form.id_tipo_calculo} onChange={handleChange}>
          <option value="">Seleccione tipo de cálculo</option>
          {tiposCalculo.map((c) => (
            <option key={c.id} value={c.id}>{c.tipo_calculo}</option>
          ))}
        </select>

        <select className="modal_input" name="id_linea_negocio" value={form.id_linea_negocio} onChange={handleChange}>
          <option value="">Seleccione línea de negocio</option>
          {lineasNegocio.map((l) => (
            <option key={l.id} value={l.id}>{l.clave_linea_negocio} — {l.linea_negocio}</option>
          ))}
        </select>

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
