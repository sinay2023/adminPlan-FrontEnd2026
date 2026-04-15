// Modal: Eliminar Grupo Plan
export function ModalEliminarGrupoPlan({ item, onClose, onDelete }) {
  return (
    <div className="modal_overlay">
      <div className="modal">

        <h2>Eliminar Grupo Plan</h2>

        <p>
          ¿Seguro que deseas eliminar <b>{item.nombre_grupo_plan}</b>?
        </p>

        <div className="modal_buttons">
          <button className="btn_cancel" onClick={onClose}>
            Cancelar
          </button>

          <button className="btn_delete" onClick={onDelete}>
            Eliminar
          </button>
        </div>

      </div>
    </div>
  );
}