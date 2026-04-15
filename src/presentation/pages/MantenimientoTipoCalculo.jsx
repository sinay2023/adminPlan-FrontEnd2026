import SidebarAdmin from "../components/SidebarAdmin";
import Header from "../components/Header";
import { Footer } from "../components/Footer";

import { useMantenimientoTipoCalculo } from "../hooks/useMantenimientoTipoCalculo";

import { MantenimientoTablaTipoCalculo } from "../components/MantenimientoTablaTipoCalculo";
import { ModalAgregarTipoCalculo } from "../components/ModalAgregarTipoCalculo";
import { ModalEditarTipoCalculo } from "../components/ModalEditarTipoCalculo";
import { ModalEliminarTipoCalculo } from "../components/ModalEliminarTipoCalculo";

export function MantenimientoTipoCalculo() {
  const {
    data, loading, error,
    currentPage, totalPages, setCurrentPage,
    search, setSearch,
    openAgregar, openEditar, openEliminar, closeModals,
    showAgregar, showEditar, showEliminar, selectedItem,
    onCrear, onActualizar, onEliminar,
  } = useMantenimientoTipoCalculo();

  return (
    <div className="plan_container">
      <div className="plan_layout">

        <SidebarAdmin />

        <main className="plan_main">
          <div className="plan_content_wrapper">

            <Header />

            {loading && <p style={{ textAlign: "center" }}>Cargando...</p>}
            {error && <p style={{ textAlign: "center", color: "red" }}>{error}</p>}

            <MantenimientoTablaTipoCalculo
              data={data}
              search={search}
              setSearch={setSearch}
              openAgregar={openAgregar}
              openEditar={openEditar}
              openEliminar={openEliminar}
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />

            {showAgregar && (
              <ModalAgregarTipoCalculo onClose={closeModals} onSave={onCrear} />
            )}

            {showEditar && selectedItem && (
              <ModalEditarTipoCalculo
                item={selectedItem}
                onClose={closeModals}
                onSave={onActualizar}
              />
            )}

            {showEliminar && selectedItem && (
              <ModalEliminarTipoCalculo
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