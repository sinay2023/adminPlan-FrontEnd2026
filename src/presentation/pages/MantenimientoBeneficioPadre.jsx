import SidebarAdmin from "../components/SidebarAdmin";
import Header from "../components/Header";
import { Footer } from "../components/Footer";

import { useMantenimientoBeneficioPadre } from "../hooks/useMantenimientoBeneficioPadre";

import { MantenimientoTablaBeneficioPadre } from "../components/MantenimientoTablaBeneficioPadre";
import { ModalAgregarBeneficioPadre } from "../components/ModalAgregarBeneficioPadre";
import { ModalEditarBeneficioPadre } from "../components/ModalEditarBeneficioPadre";
import { ModalEliminarBeneficioPadre } from "../components/ModalEliminarBeneficioPadre";

export function MantenimientoBeneficioPadre() {
  const {
    data, loading, error,
    currentPage, totalPages, setCurrentPage,
    search, setSearch,
    openAgregar, openEditar, openEliminar, closeModals,
    showAgregar, showEditar, showEliminar, selectedItem,
    onCrear, onActualizar, onEliminar,
    tiposBeneficio,
  } = useMantenimientoBeneficioPadre();

  return (
    <div className="plan_container">
      <div className="plan_layout">

        <SidebarAdmin />

        <main className="plan_main">
          <div className="plan_content_wrapper">

            <Header />

            {loading && <p style={{ textAlign: "center" }}>Cargando...</p>}
            {error && <p style={{ textAlign: "center", color: "red" }}>{error}</p>}

            <MantenimientoTablaBeneficioPadre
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
              <ModalAgregarBeneficioPadre onClose={closeModals} onSave={onCrear} tiposBeneficio={tiposBeneficio} />
            )}

            {showEditar && selectedItem && (
              <ModalEditarBeneficioPadre
                item={selectedItem}
                onClose={closeModals}
                onSave={onActualizar}
                tiposBeneficio={tiposBeneficio}
              />
            )}

            {showEliminar && selectedItem && (
              <ModalEliminarBeneficioPadre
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
