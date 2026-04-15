import { FiEdit, FiTrash2 } from "react-icons/fi";
import { Pagination } from "./Pagination";
import { Filter } from "./Filter";

export function MantenimientoTablaClientesAsociados({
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
          <h2>Clientes Asociados</h2>
          <p>Administra los roles de clientes dentro del sistema</p>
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
            <th>ID Cliente</th>
            <th>ID Rol</th>
            <th>Nombre Cliente</th>
            <th>Descripción</th>
            <th>Activo</th>
            <th>Acción</th>
          </tr>
        </thead>

        <tbody>
          {data?.length > 0 ? (
            data.map((item) => (
              <tr key={item.id_cliente}>

                <td>{item.id_cliente}</td>
                <td>{item.id_rol}</td>
                <td>{item.nombre_cliente}</td>
                <td>{item.descripcion}</td>

                <td>
                  <span className={`status ${item.activo === 1 ? "active" : "inactive"}`}>
                    {item.activo === 1 ? "Activo" : "Inactivo"}
                  </span>
                </td>

                <td>
                  <div className="action_icons">
                    <FiEdit onClick={() => openEditar(item)} className="icon_edit" />
                    <FiTrash2 onClick={() => openEliminar(item)} className="icon_delete" />
                  </div>
                </td>

              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" style={{ textAlign: "center" }}>
                No hay clientes asociados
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