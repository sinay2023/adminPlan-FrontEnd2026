// Modal: Eliminar Valor de Aceptación
export function ModalEliminarValorAceptacion({ item, onClose, onDelete }) {
  return (
    <div className="modal_overlay">
      <div className="modal">

        <h2>Eliminar Valor de Aceptación</h2>

        <p>
          ¿Seguro que deseas eliminar este registro de edades y plazos?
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