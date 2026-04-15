// Modal: Eliminar Tipo de Cálculo
export function ModalEliminarTipoCalculo({ item, onClose, onDelete }) {
  return (
    <div className="modal_overlay">
      <div className="modal">

        <h2>Eliminar Tipo de Cálculo</h2>

        <p>
          ¿Seguro que deseas eliminar <b>{item.tipo_calculo}</b>?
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