import SidebarAdmin from "../components/SidebarAdmin";
import Header from "../components/Header";
import { Footer } from "../components/Footer";

import { useMantenimientoGrupoPlan } from "../hooks/useMantenimientoGrupoPlan";

import { MantenimientoTablaGrupoPlan } from "../components/MantenimientoTablaGrupoPlan";
import { ModalAgregarGrupoPlan } from "../components/ModalAgregarGrupoPlan";
import { ModalEditarGrupoPlan } from "../components/ModalEditarGrupoPlan";
import { ModalEliminarGrupoPlan } from "../components/ModalEliminarGrupoPlan";

export function MantenimientoGrupoPlan() {
  const {
    data, loading, error,
    currentPage, totalPages, setCurrentPage,
    search, setSearch,
    openAgregar, openEditar, openEliminar, closeModals,
    showAgregar, showEditar, showEliminar, selectedItem,
    onCrear, onActualizar, onEliminar,
  } = useMantenimientoGrupoPlan();

  return (
    <div className="plan_container">
      <div className="plan_layout">

        <SidebarAdmin />

        <main className="plan_main">
          <div className="plan_content_wrapper">

            <Header />

            {loading && <p style={{ textAlign: "center" }}>Cargando...</p>}
            {error && <p style={{ textAlign: "center", color: "red" }}>{error}</p>}

            <MantenimientoTablaGrupoPlan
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
              <ModalAgregarGrupoPlan onClose={closeModals} onSave={onCrear} />
            )}

            {showEditar && selectedItem && (
              <ModalEditarGrupoPlan
                item={selectedItem}
                onClose={closeModals}
                onSave={onActualizar}
              />
            )}

            {showEliminar && selectedItem && (
              <ModalEliminarGrupoPlan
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