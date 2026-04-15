// Hook de Mantenimiento: Roles
// Conecta con el endpoint /api/rol/ del backend Django

import { useState, useEffect, useCallback } from "react";
import api from "../../infrastructure/services/api.js";
import toast from "react-hot-toast";

const normalizar = (item) => ({
  id_rol: item.id,
  nombre_rol: item.nombre_rol,
  activo: item.activo ? 1 : 0,
  _id: item.id,
});

const toPayload = (form) => ({
  nombre_rol: form.nombre_rol,
});

/* ── DATOS MOCK comentados ────────────────────────────────────────
const data = [
  { id_rol: "1", nombre_rol: "Administrador" },
  { id_rol: "2", nombre_rol: "Editor" }
];
── FIN DATOS MOCK ── */

export function useMantenimientoRoles() {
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
      const { data: resp } = await api.get('/api/rol/', { params });
      const items = resp.results ?? resp;
      const totalItems = resp.count ?? items.length;
      setTotalPages(Math.max(1, Math.ceil(totalItems / 10)));
      setData(items.map(normalizar));
    } catch (err) {
      setError("Error al cargar roles");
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
      await api.post('/api/rol/', toPayload(formData));
      toast.success("Rol creado");
      closeModals(); cargarDatos();
    } catch (err) {
      toast.error("Error al crear rol");
      console.error(err);
    }
  };

  const onActualizar = async (formData) => {
    try {
      await api.put(`/api/rol/${selectedItem._id}/`, toPayload(formData));
      toast.success("Rol actualizado");
      closeModals(); cargarDatos();
    } catch (err) {
      toast.error("Error al actualizar rol");
      console.error(err);
    }
  };

  const onEliminar = async () => {
    try {
      await api.delete(`/api/rol/${selectedItem._id}/`);
      toast.success("Rol eliminado");
      closeModals(); cargarDatos();
    } catch (err) {
      toast.error("Error al eliminar rol");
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
