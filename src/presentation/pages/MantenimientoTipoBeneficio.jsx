import SidebarAdmin from "../components/SidebarAdmin";
import Header from "../components/Header";
import { Footer } from "../components/Footer";

import { useMantenimientoTipoBeneficio } from "../hooks/useMantenimientoTipoBeneficio";

import { MantenimientoTablaTipoBeneficio } from "../components/MantenimientoTablaTipoBeneficio";
import { ModalAgregarTipoBeneficio } from "../components/ModalAgregarTipoBeneficio";
import { ModalEditarTipoBeneficio } from "../components/ModalEditarTipoBeneficio";
import { ModalEliminarTipoBeneficio } from "../components/ModalEliminarTipoBeneficio";

export function MantenimientoTipoBeneficio() {
  const {
    data, loading, error,
    currentPage, totalPages, setCurrentPage,
    search, setSearch,
    openAgregar, openEditar, openEliminar, closeModals,
    showAgregar, showEditar, showEliminar, selectedItem,
    onCrear, onActualizar, onEliminar,
  } = useMantenimientoTipoBeneficio();

  return (
    <div className="plan_container">
      <div className="plan_layout">

        <SidebarAdmin />

        <main className="plan_main">
          <div className="plan_content_wrapper">

            <Header />

            {loading && <p style={{ textAlign: "center" }}>Cargando...</p>}
            {error && <p style={{ textAlign: "center", color: "red" }}>{error}</p>}

            <MantenimientoTablaTipoBeneficio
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
              <ModalAgregarTipoBeneficio onClose={closeModals} onSave={onCrear} />
            )}

            {showEditar && selectedItem && (
              <ModalEditarTipoBeneficio
                item={selectedItem}
                onClose={closeModals}
                onSave={onActualizar}
              />
            )}

            {showEliminar && selectedItem && (
              <ModalEliminarTipoBeneficio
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
