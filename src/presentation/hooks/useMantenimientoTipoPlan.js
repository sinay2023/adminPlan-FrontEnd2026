// Hook de Mantenimiento: Tipo Plan
// Conecta con el endpoint /api/tipo_plan/ del backend Django

import { useState, useEffect, useCallback } from "react";
import api from "../../infrastructure/services/api.js";
import toast from "react-hot-toast";

const normalizar = (item) => ({
  id_tipo_plan: item.id,
  nombre_tipo_plan: item.nombre_tipo_plan,
  descripcion: item.descripcion_tipo_plan,
  activo: item.activo ? 1 : 0,
  // linea_negocio viene como objeto anidado en lectura
  id_linea_negocio: item.linea_negocio?.id ?? item.id_linea_negocio ?? "",
  _id: item.id,
});

const toPayload = (form) => ({
  nombre_tipo_plan: form.nombre_tipo_plan,
  descripcion_tipo_plan: form.descripcion,
  activo: form.activo === 1 || form.activo === true,
  id_linea_negocio: parseInt(form.id_linea_negocio) || null,
});

/* ── DATOS MOCK comentados ────────────────────────────────────────
const data = [
  { id_tipo_plan: "100", nombre_tipo_plan: "Dotal", descripcion: "Plan enfocado al ahorro...", activo: 1, id_linea_negocio: 1 },
  { id_tipo_plan: "200", nombre_tipo_plan: "Temporal", descripcion: "Protección pura por un plazo fijo...", activo: 0, id_linea_negocio: 1 },
  { id_tipo_plan: "300", nombre_tipo_plan: "Ordinario de Vida", descripcion: "Protección vitalicia...", activo: 1, id_linea_negocio: 1 },
];
const totalPages = 1;
── FIN DATOS MOCK ── */

export function useMantenimientoTipoPlan() {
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

  const [lineasNegocio, setLineasNegocio] = useState([]);

  const cargarDatos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = { page: currentPage };
      if (search.trim()) params.search = search.trim();
      const { data: resp } = await api.get('/api/tipo_plan/', { params });
      const items = resp.results ?? resp;
      const totalItems = resp.count ?? items.length;
      setTotalPages(Math.max(1, Math.ceil(totalItems / 10)));
      setData(items.map(normalizar));
    } catch (err) {
      setError("Error al cargar tipos de plan");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [currentPage, search]);

  useEffect(() => { setCurrentPage(1); }, [search]);
  useEffect(() => { cargarDatos(); }, [cargarDatos]);

  useEffect(() => {
    api.get("/api/lineas_negocio/")
      .then(({ data: resp }) => setLineasNegocio(resp.results ?? resp))
      .catch(() => {});
  }, []);

  const openAgregar = () => setShowAgregar(true);
  const openEditar = (item) => { setSelectedItem(item); setShowEditar(true); };
  const openEliminar = (item) => { setSelectedItem(item); setShowEliminar(true); };
  const closeModals = () => {
    setShowAgregar(false); setShowEditar(false);
    setShowEliminar(false); setSelectedItem(null);
  };

  const onCrear = async (formData) => {
    try {
      await api.post('/api/tipo_plan/', toPayload(formData));
      toast.success("Tipo de plan creado");
      closeModals(); cargarDatos();
    } catch (err) {
      const detail = err.response?.data;
      console.error("Error al crear tipo de plan:", detail);
      const msg = detail
        ? Object.entries(detail).map(([k, v]) => `${k}: ${[v].flat().join(", ")}`).join(" | ")
        : "Error al crear tipo de plan";
      toast.error(msg, { duration: 6000 });
    }
  };

  const onActualizar = async (formData) => {
    try {
      await api.put(`/api/tipo_plan/${selectedItem._id}/`, toPayload(formData));
      toast.success("Tipo de plan actualizado");
      closeModals(); cargarDatos();
    } catch (err) {
      toast.error("Error al actualizar tipo de plan");
      console.error(err);
    }
  };

  const onEliminar = async () => {
    try {
      await api.delete(`/api/tipo_plan/${selectedItem._id}/`);
      toast.success("Tipo de plan eliminado");
      closeModals(); cargarDatos();
    } catch (err) {
      toast.error("Error al eliminar tipo de plan");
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
    lineasNegocio,
  };
}
