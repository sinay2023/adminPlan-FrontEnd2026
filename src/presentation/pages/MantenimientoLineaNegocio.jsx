import SidebarAdmin from "../components/SidebarAdmin";
import Header from "../components/Header";
import { Footer } from "../components/Footer";

import { useMantenimientoLineaNegocio } from "../hooks/useMantenimientoLineaNegocio";

import { MantenimientoTablaLineaNegocio } from "../components/MantenimientoTablaLineaNegocio";
import { ModalAgregarLineaNegocio } from "../components/ModalAgregarLineaNegocio";
import { ModalEditarLineaNegocio } from "../components/ModalEditarLineaNegocio";
import { ModalEliminarLineaNegocio } from "../components/ModalEliminarLineaNegocio";

export function MantenimientoLineaNegocio() {
  const {
    data, loading, error,
    currentPage, totalPages, setCurrentPage,
    search, setSearch,
    openAgregar, openEditar, openEliminar, closeModals,
    showAgregar, showEditar, showEliminar, selectedItem,
    onCrear, onActualizar, onEliminar,
  } = useMantenimientoLineaNegocio();

  return (
    <div className="plan_container">
      <div className="plan_layout">

        <SidebarAdmin />

        <main className="plan_main">
          <div className="plan_content_wrapper">

            <Header />

            {/* Estado de carga y error */}
            {loading && <p style={{ textAlign: "center" }}>Cargando...</p>}
            {error && <p style={{ textAlign: "center", color: "red" }}>{error}</p>}

            <MantenimientoTablaLineaNegocio
              data={data}
              openAgregar={openAgregar}
              openEditar={openEditar}
              openEliminar={openEliminar}
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              search={search}
              setSearch={setSearch}
            />

            {/* MODALES */}
            {showAgregar && (
              <ModalAgregarLineaNegocio onClose={closeModals} onSave={onCrear} />
            )}

            {showEditar && selectedItem && (
              <ModalEditarLineaNegocio
                item={selectedItem}
                onClose={closeModals}
                onSave={onActualizar}
              />
            )}

            {showEliminar && selectedItem && (
              <ModalEliminarLineaNegocio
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
