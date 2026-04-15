// Hook de Mantenimiento: Beneficio Padre
// Conecta con el endpoint /api/beneficio_padre/ del backend Django

import { useState, useEffect, useCallback } from "react";
import api from "../../infrastructure/services/api.js";
import toast from "react-hot-toast";

const normalizar = (item) => ({
  id_beneficio_padre: item.id,
  nombre_beneficio_padre: item.nombre_beneficio_padre,
  descripcion: item.descripcion_beneficio_padre,
  secuencia: item.secuencia_beneficio_padre,
  // id_tipo_beneficio puede venir anidado (objeto) o como write-only
  id_tipo_beneficio: item.tipo_beneficio?.id ?? item.id_tipo_beneficio ?? "",
  activo: item.activo ? 1 : 0,
  _id: item.id,
});

const toPayload = (form) => ({
  nombre_beneficio_padre: form.nombre_beneficio_padre,
  descripcion_beneficio_padre: form.descripcion,
  secuencia_beneficio_padre: parseInt(form.secuencia) || 0,
  id_tipo_beneficio: parseInt(form.id_tipo_beneficio) || null,
});

/* ── DATOS MOCK comentados ────────────────────────────────────────
const data = [
  { id_beneficio_padre: "1", nombre_beneficio_padre: "Fallecimiento", descripcion: "Coberturas base de vida.", secuencia: 1, id_tipo_beneficio: "100" },
  { id_beneficio_padre: "2", nombre_beneficio_padre: "Accidentes", descripcion: "Indemnizaciones por muerte o pérdida accidental.", secuencia: 2, id_tipo_beneficio: "200" },
  { id_beneficio_padre: "3", nombre_beneficio_padre: "Invalidez", descripcion: "Pago de suma o exenciones por incapacidad.", secuencia: 3, id_tipo_beneficio: "300 / 400" },
  { id_beneficio_padre: "4", nombre_beneficio_padre: "Salud", descripcion: "Enfermedades graves, terminales u hospitalización.", secuencia: 4, id_tipo_beneficio: "300" },
  { id_beneficio_padre: "5", nombre_beneficio_padre: "Mujer", descripcion: "Coberturas específicas de cáncer o padecimientos femeninos.", secuencia: 4, id_tipo_beneficio: "300" },
  { id_beneficio_padre: "6", nombre_beneficio_padre: "Ahorro", descripcion: "Componentes de recuperación de prima.", secuencia: 5, id_tipo_beneficio: "600" },
];
const totalPages = 2;
── FIN DATOS MOCK ── */

export function useMantenimientoBeneficioPadre() {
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

  const [tiposBeneficio, setTiposBeneficio] = useState([]);

  const cargarDatos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = { page: currentPage };
      if (search.trim()) params.search = search.trim();
      const { data: resp } = await api.get('/api/beneficio_padre/', { params });
      const items = resp.results ?? resp;
      const totalItems = resp.count ?? items.length;
      setTotalPages(Math.max(1, Math.ceil(totalItems / 10)));
      setData(items.map(normalizar));
    } catch (err) {
      setError("Error al cargar beneficios padre");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [currentPage, search]);

  useEffect(() => { setCurrentPage(1); }, [search]);
  useEffect(() => { cargarDatos(); }, [cargarDatos]);

  useEffect(() => {
    api.get("/api/tipo_beneficio/")
      .then(({ data: resp }) => setTiposBeneficio(resp.results ?? resp))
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
      await api.post('/api/beneficio_padre/', toPayload(formData));
      toast.success("Beneficio padre creado");
      closeModals(); cargarDatos();
    } catch (err) {
      toast.error("Error al crear beneficio padre");
      console.error(err);
    }
  };

  const onActualizar = async (formData) => {
    try {
      await api.put(`/api/beneficio_padre/${selectedItem._id}/`, toPayload(formData));
      toast.success("Beneficio padre actualizado");
      closeModals(); cargarDatos();
    } catch (err) {
      toast.error("Error al actualizar beneficio padre");
      console.error(err);
    }
  };

  const onEliminar = async () => {
    try {
      await api.delete(`/api/beneficio_padre/${selectedItem._id}/`);
      toast.success("Beneficio padre eliminado");
      closeModals(); cargarDatos();
    } catch (err) {
      toast.error("Error al eliminar beneficio padre");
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
    tiposBeneficio,
  };
}
