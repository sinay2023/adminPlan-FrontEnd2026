// Hook de Mantenimiento: Tipo Cálculo
// Conecta con el endpoint /api/tipo_calculo/ del backend Django

import { useState, useEffect, useCallback } from "react";
import api from "../../infrastructure/services/api.js";
import toast from "react-hot-toast";

const normalizar = (item) => ({
  id_tipo_calculo: item.id,
  tipo_calculo: item.tipo_calculo,
  descripcion: item.descripcion_tipo_calculo,
  activo: item.activo ? 1 : 0,
  _id: item.id,
});

const toPayload = (form) => ({
  tipo_calculo: form.tipo_calculo,
  descripcion_tipo_calculo: form.descripcion,
  activo: form.activo === 1 || form.activo === true,
});

/* ── DATOS MOCK comentados ────────────────────────────────────────
const data = [
  { id_tipo_calculo: "100", tipo_calculo: "Tradicional", descripcion: "Separación de Riesgo y Ganancias", activo: 1 },
  { id_tipo_calculo: "200", tipo_calculo: "Universal", descripcion: "Todo va junto (Prima de Riesgo, Matemática)", activo: 1 },
];
const totalPages = 2;
── FIN DATOS MOCK ── */

export function useMantenimientoTipoCalculo() {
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
      const { data: resp } = await api.get('/api/tipo_calculo/', { params });
      const items = resp.results ?? resp;
      const totalItems = resp.count ?? items.length;
      setTotalPages(Math.max(1, Math.ceil(totalItems / 10)));
      setData(items.map(normalizar));
    } catch (err) {
      setError("Error al cargar tipos de cálculo");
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
      await api.post('/api/tipo_calculo/', toPayload(formData));
      toast.success("Tipo de cálculo creado");
      closeModals(); cargarDatos();
    } catch (err) {
      toast.error("Error al crear tipo de cálculo");
      console.error(err);
    }
  };

  const onActualizar = async (formData) => {
    try {
      await api.put(`/api/tipo_calculo/${selectedItem._id}/`, toPayload(formData));
      toast.success("Tipo de cálculo actualizado");
      closeModals(); cargarDatos();
    } catch (err) {
      toast.error("Error al actualizar tipo de cálculo");
      console.error(err);
    }
  };

  const onEliminar = async () => {
    try {
      await api.delete(`/api/tipo_calculo/${selectedItem._id}/`);
      toast.success("Tipo de cálculo eliminado");
      closeModals(); cargarDatos();
    } catch (err) {
      toast.error("Error al eliminar tipo de cálculo");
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
