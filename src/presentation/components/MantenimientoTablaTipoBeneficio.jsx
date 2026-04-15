import { FiEdit, FiTrash2 } from "react-icons/fi";
import { Pagination } from "./Pagination";
import { Filter } from "./Filter";

export function MantenimientoTablaTipoBeneficio({
  data,
  search,
  setSearch,
  openAgregar,
  openEditar,
  openEliminar,
  currentPage,
  totalPages,
  onPageChange,
}) {
  return (
    <div className="inventory_container">

      {/* HEADER */}
      <div className="inventory_header">

        <button className="add_product_btn" onClick={openAgregar}>
          +
        </button>

        <div className="inventory_title">
          <h2>Tipo Beneficios</h2>
          <p>Gestión de tipos de beneficios</p>
        </div>

      </div>

      {/* FILTER */}
      <Filter
        searchValue={search}
        onSearchChange={(e) => setSearch(e.target.value)}
      />

      {/* TABLE */}
      <table className="inventory_table">

        <thead>
          <tr>
            <th>ID</th>
            <th>Tipo</th>
            <th>Abreviatura</th>
            <th>Descripción</th>
            <th>Secuencia</th>
            <th>Activo</th>
            <th>Acción</th>
          </tr>
        </thead>

        <tbody>
          {data?.length > 0 ? (
            data.map((item) => (
              <tr key={item.id_tipo_beneficio}>

                <td>{item.id_tipo_beneficio}</td>
                <td>{item.tipo_beneficio}</td>
                <td>{item.abreviatura_tipo_beneficio}</td>
                <td>{item.descripcion}</td>
                <td>{item.secuencia}</td>

                <td>
                  <span className={`status ${item.activo === 1 ? "active" : "inactive"}`}>
                    {item.activo === 1 ? "Activo" : "Inactivo"}
                  </span>
                </td>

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
              <td colSpan="7" style={{ textAlign: "center" }}>
                No hay tipos de beneficios disponibles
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