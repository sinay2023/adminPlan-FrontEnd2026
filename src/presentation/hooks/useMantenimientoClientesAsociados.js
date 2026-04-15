// Hook de Mantenimiento: Clientes Asociados
// Conecta con el endpoint /api/clientes/ del backend Django

import { useState, useEffect, useCallback } from "react";
import api from "../../infrastructure/services/api.js";
import toast from "react-hot-toast";

const normalizar = (item) => ({
  id_cliente: item.id,
  // id_rol puede venir como objeto anidado (rol) o como id directo
  id_rol: item.rol?.id ?? item.id_rol ?? "",
  nombre_cliente: item.nombre_cliente,
  descripcion: item.descripcion_cliente,
  activo: item.activo ? 1 : 0,
  _id: item.id,
});

const toPayload = (form) => ({
  id_rol: parseInt(form.id_rol) || null,
  nombre_cliente: form.nombre_cliente || null,
  descripcion_cliente: form.descripcion || "",
  activo: form.activo === 1 || form.activo === true,
});

/* ── DATOS MOCK comentados ────────────────────────────────────────
const data = [
  { id_cliente: "1", id_rol: "1", nombre_cliente: "PENDIENTE", descripcion: "Es quien paga la prima y tiene los derechos legales sobre la póliza.", activo: 1 },
  { id_cliente: "2", id_rol: "2", nombre_cliente: "PENDIENTE", descripcion: "La persona sobre cuya vida se emite la protección.", activo: 1 },
  { id_cliente: "3", id_rol: "3", nombre_cliente: "PENDIENTE", descripcion: "Quienes recibirán la suma asegurada.", activo: 1 },
  { id_cliente: "4", id_rol: "4", nombre_cliente: "PENDIENTE", descripcion: "El vendedor que gestiona la póliza.", activo: 1 },
];
const totalPages = 2;
── FIN DATOS MOCK ── */

export function useMantenimientoClientesAsociados() {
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

  const [roles, setRoles] = useState([]);

  const cargarDatos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = { page: currentPage };
      if (search.trim()) params.search = search.trim();
      const { data: resp } = await api.get('/api/clientes/', { params });
      const items = resp.results ?? resp;
      const totalItems = resp.count ?? items.length;
      setTotalPages(Math.max(1, Math.ceil(totalItems / 10)));
      setData(items.map(normalizar));
    } catch (err) {
      setError("Error al cargar clientes asociados");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [currentPage, search]);

  useEffect(() => { setCurrentPage(1); }, [search]);
  useEffect(() => { cargarDatos(); }, [cargarDatos]);

  useEffect(() => {
    api.get("/api/rol/")
      .then(({ data: resp }) => setRoles(resp.results ?? resp))
      .catch(() => {});
  }, []);

  const openAgregar = () => setShowAgregar(true);
  const openEditar = (item) => { setSelectedItem(item); setShowEditar(true); };
  const openEliminar = (item) => { setSelectedItem(item); setShowEliminar(true); };
  const closeModals = () => {
    setShowAgregar(false); setShowEditar(false);
    setShowEliminar(false); setSelectedItem(null);
  };

  const mostrarError = (err, accion) => {
    const detail = err.response?.data;
    console.error(`Error al ${accion} cliente asociado:`, detail);
    const msg = detail
      ? Object.entries(detail).map(([k, v]) => `${k}: ${[v].flat().join(", ")}`).join(" | ")
      : `Error al ${accion} cliente asociado`;
    toast.error(msg, { duration: 6000 });
  };

  const onCrear = async (formData) => {
    try {
      await api.post('/api/clientes/', toPayload(formData));
      toast.success("Cliente asociado creado");
      closeModals(); cargarDatos();
    } catch (err) {
      mostrarError(err, "crear");
    }
  };

  const onActualizar = async (formData) => {
    try {
      await api.put(`/api/clientes/${selectedItem._id}/`, toPayload(formData));
      toast.success("Cliente asociado actualizado");
      closeModals(); cargarDatos();
    } catch (err) {
      mostrarError(err, "actualizar");
    }
  };

  const onEliminar = async () => {
    try {
      await api.delete(`/api/clientes/${selectedItem._id}/`);
      toast.success("Cliente asociado eliminado");
      closeModals(); cargarDatos();
    } catch (err) {
      toast.error("Error al eliminar cliente asociado");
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
    roles,
  };
}
