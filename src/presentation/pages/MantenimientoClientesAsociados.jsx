import SidebarAdmin from "../components/SidebarAdmin";
import Header from "../components/Header";
import { Footer } from "../components/Footer";

import { useMantenimientoClientesAsociados } from "../hooks/useMantenimientoClientesAsociados";

import { MantenimientoTablaClientesAsociados } from "../components/MantenimientoTablaClientesAsociados";
import { ModalAgregarClienteAsociado } from "../components/ModalAgregarClienteAsociado";
import { ModalEditarClienteAsociado } from "../components/ModalEditarClienteAsociado";
import { ModalEliminarClienteAsociado } from "../components/ModalEliminarClienteAsociado";

export function MantenimientoClientesAsociados() {
  const {
    data, loading, error,
    currentPage, totalPages, setCurrentPage,
    search, setSearch,
    openAgregar, openEditar, openEliminar, closeModals,
    showAgregar, showEditar, showEliminar, selectedItem,
    onCrear, onActualizar, onEliminar,
    roles,
  } = useMantenimientoClientesAsociados();

  return (
    <div className="plan_container">
      <div className="plan_layout">

        <SidebarAdmin />

        <main className="plan_main">
          <div className="plan_content_wrapper">

            <Header />

            {loading && <p style={{ textAlign: "center" }}>Cargando...</p>}
            {error && <p style={{ textAlign: "center", color: "red" }}>{error}</p>}

            <MantenimientoTablaClientesAsociados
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
              <ModalAgregarClienteAsociado onClose={closeModals} onSave={onCrear} roles={roles} />
            )}

            {showEditar && selectedItem && (
              <ModalEditarClienteAsociado
                item={selectedItem}
                onClose={closeModals}
                onSave={onActualizar}
                roles={roles}
              />
            )}

            {showEliminar && selectedItem && (
              <ModalEliminarClienteAsociado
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