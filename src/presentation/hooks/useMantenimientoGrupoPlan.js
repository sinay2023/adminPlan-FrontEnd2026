// Hook de Mantenimiento: Grupo Plan
// Conecta con el endpoint /api/administracion_plan/ del backend Django
// (GrupoPlan en frontend → AdministracionPlan en backend)

import { useState, useEffect, useCallback } from "react";
import api from "../../infrastructure/services/api.js";
import toast from "react-hot-toast";

// Mapeo: AdministracionPlan (backend) → GrupoPlan (frontend)
const normalizar = (item) => ({
  id_grupo_plan: item.id,
  nombre_grupo_plan: item.tipo_administracion_plan,
  campo_1: item.descripcion_administracion_plan,
  activo: item.activo ? 1 : 0,
  _id: item.id,
});

// Mapeo inverso: GrupoPlan (frontend) → AdministracionPlan (backend)
const toPayload = (form) => ({
  tipo_administracion_plan: form.nombre_grupo_plan,
  descripcion_administracion_plan: form.campo_1,
  activo: form.activo === 1 || form.activo === true,
});

/* ── DATOS MOCK comentados ────────────────────────────────────────
const data = [
  { id_grupo_plan: "1", nombre_grupo_plan: "Dotal", campo_1: "NADA", activo: 1 },
  { id_grupo_plan: "2", nombre_grupo_plan: "Temporal", campo_1: "NADA", activo: 1 },
  { id_grupo_plan: "3", nombre_grupo_plan: "Ordinario de Vida", campo_1: "NADA", activo: 1 },
];
const totalPages = 2;
── FIN DATOS MOCK ── */

export function useMantenimientoGrupoPlan() {
  const [showAgregar, setShowAgregar] = useState(false);
  const [showEditar, setShowEditar] = useState(false);
  const [showEliminar, setShowEliminar] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  const cargarDatos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = { page: currentPage };
      if (search.trim()) params.search = search.trim();
      const { data: resp } = await api.get('/api/administracion_plan/', { params });
      const items = resp.results ?? resp;
      const totalItems = resp.count ?? items.length;
      setTotalPages(Math.max(1, Math.ceil(totalItems / 10)));
      setData(items.map(normalizar));
    } catch (err) {
      setError("Error al cargar grupos de plan");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [currentPage, search]);

  useEffect(() => { setCurrentPage(1); }, [search]);
  useEffect(() => { cargarDatos(); }, [cargarDatos]);

  const openAgregar = () => setShowAgregar(true);
  const openEditar = (item) => { setSelectedItem(item); setShowEditar(true); };
  const openEliminar = (item) => { setSelectedItem(item); setShowEliminar(true); };
  const closeModals = () => {
    setShowAgregar(false); setShowEditar(false);
    setShowEliminar(false); setSelectedItem(null);
  };

  const onCrear = async (formData) => {
    try {
      await api.post('/api/administracion_plan/', toPayload(formData));
      toast.success("Grupo de plan creado");
      closeModals(); cargarDatos();
    } catch (err) {
      toast.error("Error al crear grupo de plan");
      console.error(err);
    }
  };

  const onActualizar = async (formData) => {
    try {
      await api.put(`/api/administracion_plan/${selectedItem._id}/`, toPayload(formData));
      toast.success("Grupo de plan actualizado");
      closeModals(); cargarDatos();
    } catch (err) {
      toast.error("Error al actualizar grupo de plan");
      console.error(err);
    }
  };

  const onEliminar = async () => {
    try {
      await api.delete(`/api/administracion_plan/${selectedItem._id}/`);
      toast.success("Grupo de plan eliminado");
      closeModals(); cargarDatos();
    } catch (err) {
      toast.error("Error al eliminar grupo de plan");
      console.error(err);
    }
  };

  return {
    data, loading, error,
    currentPage, totalPages, setCurrentPage,
    search, setSearch,
    openAgregar, openEditar, openEliminar, closeModals,
    showAgregar, showEditar, showEliminar, selectedItem,
    onCrear, onActualizar, onEliminar,
  };
}
