import { FiSearch, FiEdit, FiTrash2 } from "react-icons/fi";
import { Pagination } from "./Pagination";
import { Filter } from "./Filter";

export function MantenimientoTablaRoles({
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

        <button
          className="add_product_btn"
          onClick={openAgregar}
        >
          +
        </button>

        <div className="inventory_title">
          <h2>Gestiona los Roles</h2>
          <p>Aquí podrás consultar, modificar y eliminar roles</p>
        </div>

      </div>

      {/* FILTRO (YA INTEGRADO, SIN DUPLICAR INPUT) */}
      <Filter
        searchValue={search}
        onSearchChange={(e) => setSearch(e.target.value)}
      />

      {/* TABLA */}
      <table className="inventory_table">

        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Acción</th>
          </tr>
        </thead>

        <tbody>
          {data?.length > 0 ? (
            data.map((item) => (
              <tr key={item.id_rol}>

                <td>{item.id_rol}</td>
                <td>{item.nombre_rol}</td>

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
              <td colSpan="3" style={{ textAlign: "center" }}>
                No hay roles disponibles
              </td>
            </tr>
          )}
        </tbody>

      </table>

      {/* PAGINACIÓN */}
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