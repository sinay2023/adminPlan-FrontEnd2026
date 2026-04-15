// Vista Admin de Planes
// Tabla CRUD igual que las demás vistas admin (Tipo Plan, Productos, etc.)
// Ruta: /plan

import SidebarAdmin from "../components/SidebarAdmin";
import Header from "../components/Header";
import { Footer } from "../components/Footer";
import { MantenimientoTablaPlanes } from "../components/MantenimientoTablaPlanes";
import { ModalAgregarPlan } from "../components/ModalAgregarPlan";
import { ModalEditarPlan } from "../components/ModalEditarPlan";
import { ModalEliminarPlan } from "../components/ModalEliminarPlan";
import { useMantenimientoPlanes } from "../hooks/useMantenimientoPlanes";

export function MantenimientoPlanes() {
  const {
    data, loading, error,
    currentPage, totalPages, setCurrentPage,
    search, setSearch,
    openAgregar, openEditar, openEliminar, closeModals,
    showAgregar, showEditar, showEliminar, selectedItem,
    onCrear, onActualizar, onEliminar,
    tiposPlanes, tiposProducto, estatuses, tiposCalculo,
    gruposPlanes, monedas, clientes, esquemas, beneficios,
  } = useMantenimientoPlanes();

  return (
    <div className="plan_container">
      <div className="plan_layout">

        <SidebarAdmin />

        <main className="plan_main">
          <div className="plan_content_wrapper">

            <Header />

            {loading && <p style={{ textAlign: "center" }}>Cargando...</p>}
            {error && <p style={{ textAlign: "center", color: "red" }}>{error}</p>}

            <MantenimientoTablaPlanes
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
              <ModalAgregarPlan
                onClose={closeModals}
                onSave={onCrear}
                tiposPlanes={tiposPlanes}
                tiposProducto={tiposProducto}
                estatuses={estatuses}
                tiposCalculo={tiposCalculo}
                gruposPlanes={gruposPlanes}
                monedas={monedas}
                clientes={clientes}
                esquemas={esquemas}
                beneficios={beneficios}
              />
            )}

            {showEditar && selectedItem && (
              <ModalEditarPlan
                item={selectedItem}
                onClose={closeModals}
                onSave={onActualizar}
                tiposPlanes={tiposPlanes}
                tiposProducto={tiposProducto}
                estatuses={estatuses}
                tiposCalculo={tiposCalculo}
                gruposPlanes={gruposPlanes}
                monedas={monedas}
                clientes={clientes}
                esquemas={esquemas}
                beneficios={beneficios}
              />
            )}

            {showEliminar && selectedItem && (
              <ModalEliminarPlan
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
