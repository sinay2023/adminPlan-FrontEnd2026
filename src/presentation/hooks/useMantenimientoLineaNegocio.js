// Hook de Mantenimiento: Líneas de Negocio
// Conecta con el endpoint /api/lineas_negocio/ del backend Django

import { useState, useEffect, useCallback } from "react";
import api from "../../infrastructure/services/api.js";
import toast from "react-hot-toast";

// ── Normaliza el item de la API al formato que espera el frontend ──
const normalizar = (item) => ({
  id_linea_negocio: item.id,
  clave: item.clave_linea_negocio,
  nombre: item.linea_negocio,
  descripcion: item.descripcion_linea_negocio,
  activo: item.activo ? 1 : 0,
  _id: item.id, // ID original para operaciones CRUD
});

// ── Construye el payload para POST / PUT ───────────────────────
const toPayload = (form) => ({
  clave_linea_negocio: form.clave,
  linea_negocio: form.nombre,
  descripcion_linea_negocio: form.descripcion,
  activo: form.activo === 1 || form.activo === true,
});

/* ── DATOS MOCK comentados — reemplazados por llamadas reales ────
const data = [
  {
    id_linea_negocio: "100",
    clave: "LVI",
    nombre: "Vida Individual",
    descripcion: "Seguros de fallecimiento e invalidez para personas físicas.",
    activo: 1,
  },
  {
    id_linea_negocio: "200",
    clave: "GMM",
    nombre: "Gastos Médicos Mayores",
    descripcion: "Cobertura hospitalaria por accidente o enfermedad.",
    activo: 0,
  },
];
const totalPages = 2;
── FIN DATOS MOCK ── */

export function useMantenimientoLineaNegocio() {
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

  // ── Carga de datos desde el backend ───────────────────────────
  const cargarDatos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = { page: currentPage };
      if (search.trim()) params.search = search.trim();
      const { data: resp } = await api.get('/api/lineas_negocio/', { params });
      const items = resp.results ?? resp;
      const totalItems = resp.count ?? items.length;
      setTotalPages(Math.max(1, Math.ceil(totalItems / 10)));
      setData(items.map(normalizar));
    } catch (err) {
      setError("Error al cargar líneas de negocio");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [currentPage, search]);

  useEffect(() => { setCurrentPage(1); }, [search]);
  useEffect(() => { cargarDatos(); }, [cargarDatos]);

  // ── Control de modales ─────────────────────────────────────────
  const openAgregar = () => setShowAgregar(true);
  const openEditar = (item) => { setSelectedItem(item); setShowEditar(true); };
  const openEliminar = (item) => { setSelectedItem(item); setShowEliminar(true); };
  const closeModals = () => {
    setShowAgregar(false);
    setShowEditar(false);
    setShowEliminar(false);
    setSelectedItem(null);
  };

  // ── CRUD ───────────────────────────────────────────────────────
  const onCrear = async (formData) => {
    try {
      await api.post('/api/lineas_negocio/', toPayload(formData));
      toast.success("Línea de negocio creada");
      closeModals();
      cargarDatos();
    } catch (err) {
      toast.error("Error al crear línea de negocio");
      console.error(err);
    }
  };

  const onActualizar = async (formData) => {
    try {
      await api.put(`/api/lineas_negocio/${selectedItem._id}/`, toPayload(formData));
      toast.success("Línea de negocio actualizada");
      closeModals();
      cargarDatos();
    } catch (err) {
      toast.error("Error al actualizar línea de negocio");
      console.error(err);
    }
  };

  const onEliminar = async () => {
    try {
      await api.delete(`/api/lineas_negocio/${selectedItem._id}/`);
      toast.success("Línea de negocio eliminada");
      closeModals();
      cargarDatos();
    } catch (err) {
      toast.error("Error al eliminar línea de negocio");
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
