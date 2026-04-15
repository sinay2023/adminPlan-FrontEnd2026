import {
  FiSearch,
  FiFilter,
  FiEdit,
  FiTrash2,
} from "react-icons/fi";

import { FaFileExcel } from "react-icons/fa";
import { AiOutlineFilePdf } from "react-icons/ai";

export function MantenimientoTablaTipoBeneficios({ data, onSelectTipo }) {

  return (
    <div className="inventory_container">

      <div className="inventory_header">

        <button className="add_product_btn"> + </button>

        <div className="inventory_title">
          <h2>Gestiona los Tipos de Beneficios</h2>
          <p>Aquí podrás consultar, eliminar, modificar y agregar tipos de beneficios</p>
        </div>

      </div>

      <div className="inventory_controls">

        <div className="inventory_search_box">
          <FiSearch className="search_icon" />

          <input
            className="inventory_search"
            placeholder="Buscar tipo de beneficio..."
          />
        </div>

        <div className="inventory_buttons">

          <button>
            <FiFilter /> Filtrar
          </button>

          <button>
            <FaFileExcel /> Excel
          </button>

          <button>
            <AiOutlineFilePdf /> PDF
          </button>

        </div>

      </div>

      <table className="inventory_table">

        <thead>
          <tr>
            <th>ID Tipo</th>
            <th>Abreviatura</th>
            <th>Nombre</th>
            <th>Descripción</th>
            <th>Activo</th>
            <th>Acción</th>
          </tr>
        </thead>

        <tbody>

          {data.map((item) => (

            <tr key={item.id_tipo_beneficio}>

              <td>{item.id_tipo_beneficio}</td>
              <td>{item.abreviatura}</td>
              <td>{item.nombre}</td>
              <td>{item.descripcion}</td>

              <td>
                <span
                  className={`status ${
                    item.estado === "Activo" ? "active" : "inactive"
                  }`}
                >
                  {item.estado}
                </span>
              </td>
              <td>

                <div className="action_icons">

                  <FiEdit
                    className="icon_edit"
                    onClick={() => onSelectTipo(item)}
                  />

                  <FiTrash2 className="icon_delete" />

                </div>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}