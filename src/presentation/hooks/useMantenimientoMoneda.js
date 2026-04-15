// Hook de Mantenimiento: Moneda
// Conecta con el endpoint /api/moneda/ del backend Django

import { useState, useEffect, useCallback } from "react";
import api from "../../infrastructure/services/api.js";
import toast from "react-hot-toast";

const normalizar = (item) => ({
  id_moneda: item.id,
  clave_moneda: item.clave_moneda,
  nombre_moneda: item.nombre_moneda,
  descripcion: item.descripcion_moneda,
  activo: item.activo ? 1 : 0,
  _id: item.id,
});

const toPayload = (form) => ({
  clave_moneda: form.clave_moneda,
  nombre_moneda: form.nombre_moneda,
  descripcion_moneda: form.descripcion,
  activo: form.activo === 1 || form.activo === true,
});

/* ── DATOS MOCK comentados ────────────────────────────────────────
const data = [
  { id_moneda: "1", clave_moneda: "MXN", nombre_moneda: "Pesos", descripcion: "Moneda nacional corriente.", activo: 1 },
  { id_moneda: "2", clave_moneda: "USD", nombre_moneda: "Dólares", descripcion: "Dólar estadounidense (Tipo de cambio FIX).", activo: 1 },
  { id_moneda: "3", clave_moneda: "UDI", nombre_moneda: "UDIs", descripcion: "Unidades de Inversión (Indexadas a inflación).", activo: 0 },
  { id_moneda: "4", clave_moneda: "UMA", nombre_moneda: "UMAs", descripcion: "Unidad de Medida y Actualización.", activo: 0 },
];
const totalPages = 2;
── FIN DATOS MOCK ── */

export function useMantenimientoMoneda() {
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
      const { data: resp } = await api.get('/api/moneda/', { params });
      const items = resp.results ?? resp;
      const totalItems = resp.count ?? items.length;
      setTotalPages(Math.max(1, Math.ceil(totalItems / 10)));
      setData(items.map(normalizar));
    } catch (err) {
      setError("Error al cargar monedas");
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
      await api.post('/api/moneda/', toPayload(formData));
      toast.success("Moneda creada");
      closeModals(); cargarDatos();
    } catch (err) {
      toast.error("Error al crear moneda");
      console.error(err);
    }
  };

  const onActualizar = async (formData) => {
    try {
      await api.put(`/api/moneda/${selectedItem._id}/`, toPayload(formData));
      toast.success("Moneda actualizada");
      closeModals(); cargarDatos();
    } catch (err) {
      toast.error("Error al actualizar moneda");
      console.error(err);
    }
  };

  const onEliminar = async () => {
    try {
      await api.delete(`/api/moneda/${selectedItem._id}/`);
      toast.success("Moneda eliminada");
      closeModals(); cargarDatos();
    } catch (err) {
      toast.error("Error al eliminar moneda");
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
