import { FiSearch, FiFilter } from "react-icons/fi";
import { FaFileExcel } from "react-icons/fa";
import { AiOutlineFilePdf } from "react-icons/ai";
import { useDevToast } from "../hooks/useDevToast";

export function Filter({ searchValue, onSearchChange }) {
  const { mostrarMensajeDev, mostrarDevToast } = useDevToast();

  return (
    <div className="inventory_controls">

      {/* BUSCADOR */}
      <div className="inventory_search_box">
        <FiSearch className="search_icon" />

        <input
          className="inventory_search"
          placeholder="Buscar..."
          value={searchValue}
          onChange={onSearchChange}
        />
      </div>

      {/* BOTONES */}
      <div className="inventory_buttons">

        <button onClick={mostrarDevToast}>
          <FiFilter /> Filtrar
        </button>

        {/* BLOQUEADOS */}
        <button onClick={mostrarDevToast}>
          <FaFileExcel /> Excel
        </button>

        <button onClick={mostrarDevToast}>
          <AiOutlineFilePdf /> PDF
        </button>

      </div>

      {/* TOAST (igual al sidebar) */}
      {mostrarMensajeDev && (
        <div className="dev-toast">
          EN DESARROLLO
        </div>
      )}

    </div>
  );
}