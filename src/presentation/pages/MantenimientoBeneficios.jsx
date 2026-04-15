import SidebarAdmin from "../components/SidebarAdmin";
import Header from "../components/Header";
import { Footer } from "../components/Footer";

import { useMantenimientoBeneficios } from "../hooks/useMantenimientoBeneficios";

import { MantenimientoTablaBeneficios } from "../components/MantenimientoTablaBeneficios";
import { ModalAgregarBeneficios } from "../components/ModalAgregarBeneficios";
import { ModalEditarBeneficios } from "../components/ModalEditarBeneficios";
import { ModalEliminarBeneficios } from "../components/ModalEliminarBeneficios";

export function MantenimientoBeneficios() {
  const {
    data, loading, error,
    currentPage, totalPages, setCurrentPage,
    search, setSearch,
    openAgregar, openEditar, openEliminar, closeModals,
    showAgregar, showEditar, showEliminar, selectedItem,
    onCrear, onActualizar, onEliminar,
    tiposBeneficio, beneficiosPadre, lineasNegocio,
  } = useMantenimientoBeneficios();

  return (
    <div className="plan_container">
      <div className="plan_layout">

        <SidebarAdmin />

        <main className="plan_main">
          <div className="plan_content_wrapper">

            <Header />

            {loading && <p style={{ textAlign: "center" }}>Cargando...</p>}
            {error && <p style={{ textAlign: "center", color: "red" }}>{error}</p>}

            <MantenimientoTablaBeneficios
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
              <ModalAgregarBeneficios
                onClose={closeModals}
                onSave={onCrear}
                tiposBeneficio={tiposBeneficio}
                beneficiosPadre={beneficiosPadre}
                lineasNegocio={lineasNegocio}
              />
            )}

            {showEditar && selectedItem && (
              <ModalEditarBeneficios
                item={selectedItem}
                onClose={closeModals}
                onSave={onActualizar}
                tiposBeneficio={tiposBeneficio}
                beneficiosPadre={beneficiosPadre}
                lineasNegocio={lineasNegocio}
              />
            )}

            {showEliminar && selectedItem && (
              <ModalEliminarBeneficios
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
