import { FiEdit, FiTrash2 } from "react-icons/fi";
import { Filter } from "./Filter";
import { Pagination } from "./Pagination";
const estatusKey = (estatus = "") => {
          const map = {
             "aprobado":   "aprobado",
            "rechazado":  "rechazado",
             "en revisión":"revision",
            "en revision":"revision",
          };
          return map[estatus.toLowerCase()] ?? "revision";
      };

export function TablaPlanes({
  data,
  search,
  setSearch,
  onNuevo,
  currentPage,
  totalPages,
  onPageChange,
}) {
  return (
    <div className="inventory_container">

      {/* HEADER */}
      <div className="inventory_header">
        <div className="inventory_title">
          <h2>Mis Planes</h2>
          <p>Consulta y gestiona tus planes de seguro</p>
        </div>
        <button className="add_product_btn" onClick={onNuevo}>+</button>
      </div>

      {/* BUSCADOR */}
      <Filter
        searchValue={search}
        onSearchChange={(e) => setSearch(e.target.value)}
      />

      {/* TABLA */}
      <table className="inventory_table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Tipo de Plan</th>
            <th>Producto</th>
            <th>Estatus</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={5} style={{ textAlign: "center", padding: "1.5rem" }}>
                No hay planes registrados
              </td>
            </tr>
          ) : (
            data.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.nombre_tipo_plan}</td>
                <td>{item.nombre_tipo_producto}</td>
                <td>
                  <span className={`status status_${estatusKey(item.estatus)}`}>
                    {item.estatus || "—"}
                  </span>
                </td>
                <td>
                  <div className="action_icons">
                    <FiEdit className="icon_edit" />
                    <FiTrash2 className="icon_delete" />
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* PAGINACIÓN */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
      />

    </div>
  );
}
