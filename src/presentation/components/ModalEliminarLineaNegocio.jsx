// Modal: Eliminar Línea de Negocio
// Recibe: item (datos del registro), onClose (cerrar), onDelete() (eliminar en backend)

export function ModalEliminarLineaNegocio({ item, onClose, onDelete }) {
  return (
    <div className="modal_overlay">
      <div className="modal">

        <h2>Eliminar Línea de Negocio</h2>

        <p>
          ¿Seguro que deseas eliminar <b>{item.nombre}</b>?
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
