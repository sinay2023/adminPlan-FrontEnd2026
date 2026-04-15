// Hook de Mantenimiento: Esquema Aportación
// Conecta con el endpoint /api/esquema_aportacion/ del backend Django

import { useState, useEffect, useCallback } from "react";
import api from "../../infrastructure/services/api.js";
import toast from "react-hot-toast";

const normalizar = (item) => ({
  id: item.id,
  nombre_aportacion: item.nombre_aportacion,
  descripcion: item.descripcion_aportacion,
  activo: item.activo ? 1 : 0,
  _id: item.id,
});

const toPayload = (form) => ({
  nombre_aportacion: form.nombre_aportacion,
  descripcion_aportacion: form.descripcion,
  activo: form.activo === 1 || form.activo === true,
});

/* ── DATOS MOCK comentados ────────────────────────────────────────
const data = [
  { id: "1", nombre_aportacion: "Anual", descripcion: "Un solo pago al año", activo: 1 },
  { id: "2", nombre_aportacion: "Semestral", descripcion: "Dos pagos al año (aplica recargo por pago fraccionado).", activo: 1 },
  { id: "3", nombre_aportacion: "Trimestral", descripcion: "Cuatro pagos al año.", activo: 1 },
  { id: "4", nombre_aportacion: "Mensual", descripcion: "Doce pagos", activo: 1 },
  { id: "5", nombre_aportacion: "Prima Única", descripcion: "Un solo pago que cubre toda la vigencia del seguro.", activo: 1 },
];
const totalPages = 2;
── FIN DATOS MOCK ── */

export function useMantenimientoEsquemaAportacion() {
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
      const { data: resp } = await api.get('/api/esquema_aportacion/', { params });
      const items = resp.results ?? resp;
      const totalItems = resp.count ?? items.length;
      setTotalPages(Math.max(1, Math.ceil(totalItems / 10)));
      setData(items.map(normalizar));
    } catch (err) {
      setError("Error al cargar esquemas de aportación");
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
      await api.post('/api/esquema_aportacion/', toPayload(formData));
      toast.success("Esquema de aportación creado");
      closeModals(); cargarDatos();
    } catch (err) {
      toast.error("Error al crear esquema de aportación");
      console.error(err);
    }
  };

  const onActualizar = async (formData) => {
    try {
      await api.put(`/api/esquema_aportacion/${selectedItem._id}/`, toPayload(formData));
      toast.success("Esquema de aportación actualizado");
      closeModals(); cargarDatos();
    } catch (err) {
      toast.error("Error al actualizar esquema de aportación");
      console.error(err);
    }
  };

  const onEliminar = async () => {
    try {
      await api.delete(`/api/esquema_aportacion/${selectedItem._id}/`);
      toast.success("Esquema de aportación eliminado");
      closeModals(); cargarDatos();
    } catch (err) {
      toast.error("Error al eliminar esquema de aportación");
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
