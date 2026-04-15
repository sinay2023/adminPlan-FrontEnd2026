// Modal: Eliminar Tipo Beneficio
export function ModalEliminarTipoBeneficio({ item, onClose, onDelete }) {
  return (
    <div className="modal_overlay">
      <div className="modal">

        <h2>Eliminar Tipo Beneficio</h2>

        <p>¿Eliminar <b>{item.tipo_beneficio}</b>?</p>

        <div className="modal_buttons">
          <button onClick={onClose} className="btn_cancel">Cancelar</button>
          <button onClick={onDelete} className="btn_delete">Eliminar</button>
        </div>

      </div>
    </div>
  );
}
