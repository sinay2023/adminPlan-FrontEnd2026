import SidebarAdmin from "../components/SidebarAdmin";
import Header from "../components/Header";
import { Footer } from "../components/Footer";

import { useMantenimientoProducto } from "../hooks/useMantenimientoProducto";

import { MantenimientoTablaProducto } from "../components/MantenimientoTablaProducto";
import { ModalAgregarProducto } from "../components/ModalAgregarProducto";
import { ModalEditarProducto } from "../components/ModalEditarProducto";
import { ModalEliminarProducto } from "../components/ModalEliminarProducto";

export function MantenimientoProducto() {
  const {
    data, loading, error,
    currentPage, totalPages, setCurrentPage,
    search, setSearch,
    openAgregar, openEditar, openEliminar, closeModals,
    showAgregar, showEditar, showEliminar, selectedItem,
    onCrear, onActualizar, onEliminar,
    tiposCalculo, lineasNegocio,
  } = useMantenimientoProducto();

  return (
    <div className="plan_container">
      <div className="plan_layout">

        <SidebarAdmin />

        <main className="plan_main">
          <div className="plan_content_wrapper">

            <Header />

            {loading && <p style={{ textAlign: "center" }}>Cargando...</p>}
            {error && <p style={{ textAlign: "center", color: "red" }}>{error}</p>}

            <MantenimientoTablaProducto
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
              <ModalAgregarProducto onClose={closeModals} onSave={onCrear} tiposCalculo={tiposCalculo} lineasNegocio={lineasNegocio} />
            )}

            {showEditar && selectedItem && (
              <ModalEditarProducto
                item={selectedItem}
                onClose={closeModals}
                onSave={onActualizar}
                tiposCalculo={tiposCalculo}
                lineasNegocio={lineasNegocio}
              />
            )}

            {showEliminar && selectedItem && (
              <ModalEliminarProducto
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