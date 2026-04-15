import SidebarAdmin from "../components/SidebarAdmin";
import Header from "../components/Header";
import { Footer } from "../components/Footer";

import { useMantenimientoRoles } from "../hooks/useMantenimientoRoles";

import { MantenimientoTablaRoles } from "../components/MantenimientoTablaRoles";

import { ModalAgregarRol } from "../components/ModalAgregarRol";
import { ModalEditarRol } from "../components/ModalEditarRol";
import { ModalEliminarRol } from "../components/ModalEliminarRol";

export function MantenimientoRoles() {

  const {
    data, loading, error,
    currentPage, totalPages, setCurrentPage,
    search, setSearch,
    openAgregar, openEditar, openEliminar, closeModals,
    showAgregar, showEditar, showEliminar, selectedItem,
    onCrear, onActualizar, onEliminar,
  } = useMantenimientoRoles();

  return (
    <div className="plan_container">
      <div className="plan_layout">

        <SidebarAdmin />

        <main className="plan_main">
          <div className="plan_content_wrapper">

            <Header />

            {loading && <p style={{ textAlign: "center" }}>Cargando...</p>}
            {error && <p style={{ textAlign: "center", color: "red" }}>{error}</p>}

            <MantenimientoTablaRoles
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
              <ModalAgregarRol onClose={closeModals} onSave={onCrear} />
            )}

            {showEditar && selectedItem && (
              <ModalEditarRol
                item={selectedItem}
                onClose={closeModals}
                onSave={onActualizar}
              />
            )}

            {showEliminar && selectedItem && (
              <ModalEliminarRol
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