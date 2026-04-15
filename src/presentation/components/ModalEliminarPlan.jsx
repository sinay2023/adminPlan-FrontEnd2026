// Modal: Eliminar Plan
export function ModalEliminarPlan({ item, onClose, onDelete }) {
  return (
    <div className="modal_overlay">
      <div className="modal">

        <h2>Eliminar Plan</h2>

        <p>
          ¿Seguro que deseas eliminar el plan <b>#{item.id}</b>{item.nombre_tipo_plan ? ` (${item.nombre_tipo_plan})` : ""}?
        </p>

        <div className="modal_buttons">
          <button className="btn_cancel" onClick={onClose}>Cancelar</button>
          <button className="btn_delete" onClick={onDelete}>Eliminar</button>
        </div>

      </div>
    </div>
  );
}
