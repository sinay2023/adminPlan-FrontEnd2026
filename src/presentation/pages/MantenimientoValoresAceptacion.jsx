import SidebarAdmin from "../components/SidebarAdmin";
import Header from "../components/Header";
import { Footer } from "../components/Footer";

import { useMantenimientoValoresAceptacion } from "../hooks/useMantenimientoValoresAceptacion";

import { MantenimientoTablaValoresAceptacion } from "../components/MantenimientoTablaValoresAceptacion";
import { ModalAgregarValorAceptacion } from "../components/ModalAgregarValorAceptacion";
import { ModalEditarValorAceptacion } from "../components/ModalEditarValorAceptacion";
import { ModalEliminarValorAceptacion } from "../components/ModalEliminarValorAceptacion";

export function MantenimientoValoresAceptacion() {
  const {
    data, loading, error,
    currentPage, totalPages, setCurrentPage,
    search, setSearch,
    openAgregar, openEditar, openEliminar, closeModals,
    showAgregar, showEditar, showEliminar, selectedItem,
    onCrear, onActualizar, onEliminar,
  } = useMantenimientoValoresAceptacion();

  return (
    <div className="plan_container">
      <div className="plan_layout">

        <SidebarAdmin />

        <main className="plan_main">
          <div className="plan_content_wrapper">

            <Header />

            {loading && <p style={{ textAlign: "center" }}>Cargando...</p>}
            {error && <p style={{ textAlign: "center", color: "red" }}>{error}</p>}

            <MantenimientoTablaValoresAceptacion
              data={data}
              openAgregar={openAgregar}
              openEditar={openEditar}
              openEliminar={openEliminar}
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />

            {showAgregar && (
              <ModalAgregarValorAceptacion onClose={closeModals} onSave={onCrear} />
            )}

            {showEditar && selectedItem && (
              <ModalEditarValorAceptacion
                item={selectedItem}
                onClose={closeModals}
                onSave={onActualizar}
              />
            )}

            {showEliminar && selectedItem && (
              <ModalEliminarValorAceptacion
                item={selectedItem}
                onClose={closeModals}
                onDelete={onEliminar}
              />
            )}

          </div>
        </main>

      </div>

      <Footer />
    </div>
  );
}