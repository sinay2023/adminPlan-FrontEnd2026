import { FiEdit, FiTrash2, FiFilter } from "react-icons/fi";
import { FaFileExcel } from "react-icons/fa";
import { AiOutlineFilePdf } from "react-icons/ai";
import { Pagination } from "./Pagination";
import { useDevToast } from "../hooks/useDevToast";

export function MantenimientoTablaValoresAceptacion({
  data,
  openAgregar,
  openEditar,
  openEliminar,
  currentPage,
  totalPages,
  onPageChange,
}) {
  const { mostrarMensajeDev, mostrarDevToast } = useDevToast();

  return (
    <div className="inventory_container">

      {/* HEADER */}
      <div className="inventory_header">

        <button className="add_product_btn" onClick={openAgregar}>
          +
        </button>

        <div className="inventory_title">
          <h2>Valores de Aceptación</h2>
          <p>Consulta y administra los rangos de edad y plazos permitidos</p>
        </div>

      </div>

      {/* CONTROLES (sin buscador) */}
      <div className="inventory_controls">
        <div className="inventory_buttons">
          <button onClick={mostrarDevToast}><FiFilter /> Filtrar</button>
          <button onClick={mostrarDevToast}><FaFileExcel /> Excel</button>
          <button onClick={mostrarDevToast}><AiOutlineFilePdf /> PDF</button>
        </div>
        {mostrarMensajeDev && <div className="dev-toast">EN DESARROLLO</div>}
      </div>

      {/* TABLE */}
      <table className="inventory_table">

        <thead>
          <tr>
            <th>Edad Mínima</th>
            <th>Edad Máxima</th>
            <th>Plazo Mínimo</th>
            <th>Plazo Máximo</th>
            <th>Acción</th>
          </tr>
        </thead>

        <tbody>
          {data?.length > 0 ? (
            data.map((item) => (
              <tr key={item.id_valor}>

                <td>{item.edad_minima}</td>
                <td>{item.edad_maxima}</td>
                <td>{item.plazo_minimo}</td>
                <td>{item.plazo_maximo}</td>

                <td>
                  <div className="action_icons">

                    <FiEdit
                      className="icon_edit"
                      onClick={() => openEditar(item)}
                    />

                    <FiTrash2
                      className="icon_delete"
                      onClick={() => openEliminar(item)}
                    />

                  </div>
                </td>

              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                No hay valores de aceptación disponibles
              </td>
            </tr>
          )}
        </tbody>

      </table>

      {/* PAGINATION */}
      <div className="table_footer">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={onPageChange}
        />
      </div>

    </div>
  );
}