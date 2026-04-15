import SidebarAdmin from "../components/SidebarAdmin";
import Header from "../components/Header";
import { Footer } from "../components/Footer";

import { useMantenimientoTipoPlan } from "../hooks/useMantenimientoTipoPlan";

import { MantenimientoTablaTipoPlan } from "../components/MantenimientoTablaTipoPlan";
import { ModalAgregarTipoPlan } from "../components/ModalAgregarTipoPlan";
import { ModalEditarTipoPlan } from "../components/ModalEditarTipoPlan";
import { ModalEliminarTipoPlan } from "../components/ModalEliminarTipoPlan";

export function MantenimientoTipoPlan() {
  const {
    data, loading, error,
    currentPage, totalPages, setCurrentPage,
    search, setSearch,
    openAgregar, openEditar, openEliminar, closeModals,
    showAgregar, showEditar, showEliminar, selectedItem,
    onCrear, onActualizar, onEliminar,
    lineasNegocio,
  } = useMantenimientoTipoPlan();

  return (
    <div className="plan_container">
      <div className="plan_layout">

        <SidebarAdmin />

        <main className="plan_main">
          <div className="plan_content_wrapper">

            <Header />

            {loading && <p style={{ textAlign: "center" }}>Cargando...</p>}
            {error && <p style={{ textAlign: "center", color: "red" }}>{error}</p>}

            <MantenimientoTablaTipoPlan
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
              <ModalAgregarTipoPlan onClose={closeModals} onSave={onCrear} lineasNegocio={lineasNegocio} />
            )}

            {showEditar && selectedItem && (
              <ModalEditarTipoPlan
                item={selectedItem}
                onClose={closeModals}
                onSave={onActualizar}
                lineasNegocio={lineasNegocio}
              />
            )}

            {showEliminar && selectedItem && (
              <ModalEliminarTipoPlan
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