// Modal: Eliminar Rol
export function ModalEliminarRol({ item, onClose, onDelete }) {

  return (

    <div className="modal_overlay">

      <div className="modal">

        <h2>Eliminar Rol</h2>

        <p>

          ¿Seguro que deseas eliminar
          <b> {item.nombre_rol} </b>?

        </p>

        <div className="modal_buttons">

          <button
            className="btn_cancel"
            onClick={onClose}
          >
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