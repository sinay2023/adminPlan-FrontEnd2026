// Modal: Editar Plan
import { useState } from "react";

export function ModalEditarPlan({
  item, onClose, onSave,
  tiposPlanes = [], tiposProducto = [], estatuses = [], tiposCalculo = [],
  gruposPlanes = [], monedas = [], clientes = [], esquemas = [], beneficios = [],
}) {
  const [form, setForm] = useState({
    id_tipo_plan: item.id_tipo_plan ?? "",
    id_tipo_producto: item.id_tipo_producto ?? "",
    id_estatus_plan: item.id_estatus_plan ?? "",
    id_tipo_calculo: item.id_tipo_calculo ?? "",
    id_administracion_plan: item.id_administracion_plan ?? "",
    id_moneda: item.id_moneda ?? "",
    id_cliente: item.id_cliente ?? "",
    id_esquema_aportacion: item.id_esquema_aportacion ?? "",
    id_beneficio: item.id_beneficio ?? "",
    edad_minima: item.edad_minima ?? "",
    edad_maxima: item.edad_maxima ?? "",
    plazo_minimo: item.plazo_minimo ?? "",
    plazo_maximo: item.plazo_maximo ?? "",
    activo: item.activo ?? 1,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? (checked ? 1 : 0) : value }));
  };

  return (
    <div className="modal_overlay">
      <div className="modal">

        <h2>Editar Plan</h2>

        <select className="modal_input" name="id_tipo_plan" value={form.id_tipo_plan} onChange={handleChange}>
          <option value="">Tipo de Plan *</option>
          {tiposPlanes.map((t) => <option key={t.id} value={t.id}>{t.nombre_tipo_plan}</option>)}
        </select>

        <select className="modal_input" name="id_tipo_producto" value={form.id_tipo_producto} onChange={handleChange}>
          <option value="">Tipo de Producto</option>
          {tiposProducto.map((p) => <option key={p.id} value={p.id}>{p.nombre_tipo_producto}</option>)}
        </select>

        <select className="modal_input" name="id_estatus_plan" value={form.id_estatus_plan} onChange={handleChange}>
          <option value="">Estatus del Plan</option>
          {estatuses.map((e) => <option key={e.id} value={e.id}>{e.estatus_plan}</option>)}
        </select>

        <select className="modal_input" name="id_tipo_calculo" value={form.id_tipo_calculo} onChange={handleChange}>
          <option value="">Tipo de Cálculo</option>
          {tiposCalculo.map((c) => <option key={c.id} value={c.id}>{c.tipo_calculo}</option>)}
        </select>

        <select className="modal_input" name="id_administracion_plan" value={form.id_administracion_plan} onChange={handleChange}>
          <option value="">Grupo Plan</option>
          {gruposPlanes.map((g) => <option key={g.id} value={g.id}>{g.tipo_administracion_plan}</option>)}
        </select>

        <select className="modal_input" name="id_moneda" value={form.id_moneda} onChange={handleChange}>
          <option value="">Moneda</option>
          {monedas.map((m) => <option key={m.id} value={m.id}>{m.clave_moneda} — {m.nombre_moneda}</option>)}
        </select>

        <select className="modal_input" name="id_cliente" value={form.id_cliente} onChange={handleChange}>
          <option value="">Cliente Asociado</option>
          {clientes.map((c) => <option key={c.id} value={c.id}>{c.nombre_cliente}</option>)}
        </select>

        <select className="modal_input" name="id_esquema_aportacion" value={form.id_esquema_aportacion} onChange={handleChange}>
          <option value="">Esquema de Aportación</option>
          {esquemas.map((e) => <option key={e.id} value={e.id}>{e.nombre_aportacion}</option>)}
        </select>

        <select className="modal_input" name="id_beneficio" value={form.id_beneficio} onChange={handleChange}>
          <option value="">Beneficio</option>
          {beneficios.map((b) => <option key={b.id} value={b.id}>{b.abreviatura_beneficio} — {b.nombre_beneficio}</option>)}
        </select>

        <input className="modal_input" type="number" name="edad_minima" placeholder="Edad mínima" value={form.edad_minima} onChange={handleChange} />
        <input className="modal_input" type="number" name="edad_maxima" placeholder="Edad máxima" value={form.edad_maxima} onChange={handleChange} />
        <input className="modal_input" type="number" name="plazo_minimo" placeholder="Plazo mínimo" value={form.plazo_minimo} onChange={handleChange} />
        <input className="modal_input" type="number" name="plazo_maximo" placeholder="Plazo máximo" value={form.plazo_maximo} onChange={handleChange} />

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
