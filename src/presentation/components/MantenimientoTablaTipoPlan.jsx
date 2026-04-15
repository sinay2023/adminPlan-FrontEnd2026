import { FiEdit, FiTrash2 } from "react-icons/fi";
import { Pagination } from "./Pagination";
import { Filter } from "./Filter";

export function MantenimientoTablaTipoPlan({
  data,
  openAgregar,
  openEditar,
  openEliminar,
  currentPage,
  totalPages,
  onPageChange,
  search,
  setSearch,
}) {
  return (
    <div className="inventory_container">

      {/* HEADER */}
      <div className="inventory_header">
        <button className="add_product_btn" onClick={openAgregar}>
          +
        </button>

        <div className="inventory_title">
          <h2>Tipos de Plan</h2>
          <p>Gestiona los tipos de plan</p>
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
            <th>Nombre</th>
            <th>Descripción</th>
            <th>Activo</th>
            <th>ID linea de negocio</th>
            <th>Acción</th>
          </tr>
        </thead>

        <tbody>
          {data.map((item) => (
            <tr key={item.id_tipo_plan}>
              <td>{item.id_tipo_plan}</td>
              <td>{item.nombre_tipo_plan}</td>
              <td>{item.descripcion}</td>

              <td>
                <span className={`status ${item.activo === 1 ? "active" : "inactive"}`}>
                  {item.activo === 1 ? "Activo" : "Inactivo"}
                </span>
              </td>
             
                  <td>{item.id_linea_negocio}</td>

              <td>
                <div className="action_icons">
                  <FiEdit onClick={() => openEditar(item)} />
                  <FiTrash2 onClick={() => openEliminar(item)} />
                </div>
              </td>
            </tr>
          ))}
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