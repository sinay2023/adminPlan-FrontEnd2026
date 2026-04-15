// Hook de Mantenimiento: Tipo Beneficio
// Conecta con el endpoint /api/tipo_beneficio/ del backend Django

import { useState, useEffect, useCallback } from "react";
import api from "../../infrastructure/services/api.js";
import toast from "react-hot-toast";

const normalizar = (item) => ({
  id_tipo_beneficio: item.id,
  tipo_beneficio: item.tipo_beneficio,
  abreviatura_tipo_beneficio: item.abreviatura_tipo_beneficio,
  descripcion: item.descripcion_tipo_beneficio,
  secuencia: item.secuencia_tipo_beneficio,
  activo: item.activo ? 1 : 0,
  _id: item.id,
});

const toPayload = (form) => ({
  tipo_beneficio: form.tipo_beneficio,
  abreviatura_tipo_beneficio: form.abreviatura_tipo_beneficio,
  descripcion_tipo_beneficio: form.descripcion,
  secuencia_tipo_beneficio: parseInt(form.secuencia) || 0,
  activo: form.activo === 1 || form.activo === true,
});

/* ── DATOS MOCK comentados ────────────────────────────────────────
const data = [
  {
    id_tipo_beneficio: "100",
    tipo_beneficio: "Básico",
    abreviatura_tipo_beneficio: "BASIC",
    descripcion: "Beneficio Básico",
    secuencia: 1,
    activo: 1,
  },
  {
    id_tipo_beneficio: "200",
    tipo_beneficio: "Al fallecimiento",
    abreviatura_tipo_beneficio: "DEATH",
    descripcion: "Beneficios al fallecimiento",
    secuencia: 1,
    activo: 1,
  }
];
const totalPages = 2;
── FIN DATOS MOCK ── */

export function useMantenimientoTipoBeneficio() {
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
      const { data: resp } = await api.get('/api/tipo_beneficio/', { params });
      const items = resp.results ?? resp;
      const totalItems = resp.count ?? items.length;
      setTotalPages(Math.max(1, Math.ceil(totalItems / 10)));
      setData(items.map(normalizar));
    } catch (err) {
      setError("Error al cargar tipos de beneficio");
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
      await api.post('/api/tipo_beneficio/', toPayload(formData));
      toast.success("Tipo de beneficio creado");
      closeModals(); cargarDatos();
    } catch (err) {
      toast.error("Error al crear tipo de beneficio");
      console.error(err);
    }
  };

  const onActualizar = async (formData) => {
    try {
      await api.put(`/api/tipo_beneficio/${selectedItem._id}/`, toPayload(formData));
      toast.success("Tipo de beneficio actualizado");
      closeModals(); cargarDatos();
    } catch (err) {
      toast.error("Error al actualizar tipo de beneficio");
      console.error(err);
    }
  };

  const onEliminar = async () => {
    try {
      await api.delete(`/api/tipo_beneficio/${selectedItem._id}/`);
      toast.success("Tipo de beneficio eliminado");
      closeModals(); cargarDatos();
    } catch (err) {
      toast.error("Error al eliminar tipo de beneficio");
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
