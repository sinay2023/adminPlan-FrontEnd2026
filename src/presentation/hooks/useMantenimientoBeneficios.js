// Hook de Mantenimiento: Beneficios
// Conecta con el endpoint /api/beneficio/ del backend Django

import { useState, useEffect, useCallback } from "react";
import api from "../../infrastructure/services/api.js";
import toast from "react-hot-toast";

const normalizar = (item) => ({
  id_beneficio: item.id,
  // Las FKs vienen como objetos anidados (read) o como IDs (write-only)
  id_beneficio_padre: item.beneficio_padre?.id ?? item.id_beneficio_padre ?? "",
  id_tipo_beneficio: item.tipo_beneficio?.id ?? item.id_tipo_beneficio ?? "",
  id_linea_negocio: item.linea_negocio?.id ?? item.id_linea_negocio ?? "",
  abreviatura_beneficio: item.abreviatura_beneficio,
  nombre_beneficio: item.nombre_beneficio,
  descripcion: item.descripcion_benefecio, // Nota: el backend tiene typo "benefecio"
  secuencia: item.secuencia_beneficio,
  activo: item.activo ? 1 : 0,
  _id: item.id,
});

const toPayload = (form) => ({
  id_beneficio_padre: parseInt(form.id_beneficio_padre) || null,
  id_tipo_beneficio: parseInt(form.id_tipo_beneficio) || null,
  id_linea_negocio: parseInt(form.id_linea_negocio) || null,
  abreviatura_beneficio: form.abreviatura_beneficio,
  nombre_beneficio: form.nombre_beneficio,
  descripcion_benefecio: form.descripcion, // Nota: typo heredado del modelo
  secuencia_beneficio: parseInt(form.secuencia) || 0,
  activo: form.activo === 1 || form.activo === true,
});

/* ── DATOS MOCK comentados ────────────────────────────────────────
const data = [
  { id_beneficio: "100", id_beneficio_padre: "1", id_tipo_beneficio: "100", abreviatura_beneficio: "BASIC", nombre_beneficio: "Básico", descripcion: "Fallecimiento por cualquier causa.", secuencia: "1" },
  { id_beneficio: "", id_beneficio_padre: "1", id_tipo_beneficio: "200", abreviatura_beneficio: "PAM", nombre_beneficio: "Adicional Fallecimiento", descripcion: "Protección Adicional por Fallecimiento.", secuencia: "1" },
  { id_beneficio: "", id_beneficio_padre: "2", id_tipo_beneficio: "200", abreviatura_beneficio: "IMA", nombre_beneficio: "Muerte Accidental", descripcion: "Indemnización por Muerte Accidental.", secuencia: "1" },
];
const totalPages = 2;
── FIN DATOS MOCK ── */

export function useMantenimientoBeneficios() {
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
  const [beneficiosPadre, setBeneficiosPadre] = useState([]);
  const [lineasNegocio, setLineasNegocio] = useState([]);

  const cargarDatos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = { page: currentPage };
      if (search.trim()) params.search = search.trim();
      const { data: resp } = await api.get('/api/beneficio/', { params });
      const items = resp.results ?? resp;
      const totalItems = resp.count ?? items.length;
      setTotalPages(Math.max(1, Math.ceil(totalItems / 10)));
      setData(items.map(normalizar));
    } catch (err) {
      setError("Error al cargar beneficios");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [currentPage, search]);

  useEffect(() => { setCurrentPage(1); }, [search]);
  useEffect(() => { cargarDatos(); }, [cargarDatos]);

  useEffect(() => {
    Promise.all([
      api.get("/api/tipo_beneficio/"),
      api.get("/api/beneficio_padre/"),
      api.get("/api/lineas_negocio/"),
    ]).then(([tipoBenefResp, padreResp, lineaResp]) => {
      setTiposBeneficio(tipoBenefResp.data.results ?? tipoBenefResp.data);
      setBeneficiosPadre(padreResp.data.results ?? padreResp.data);
      setLineasNegocio(lineaResp.data.results ?? lineaResp.data);
    }).catch(() => {});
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
      await api.post('/api/beneficio/', toPayload(formData));
      toast.success("Beneficio creado");
      closeModals(); cargarDatos();
    } catch (err) {
      toast.error("Error al crear beneficio");
      console.error(err);
    }
  };

  const onActualizar = async (formData) => {
    try {
      await api.put(`/api/beneficio/${selectedItem._id}/`, toPayload(formData));
      toast.success("Beneficio actualizado");
      closeModals(); cargarDatos();
    } catch (err) {
      toast.error("Error al actualizar beneficio");
      console.error(err);
    }
  };

  const onEliminar = async () => {
    try {
      await api.delete(`/api/beneficio/${selectedItem._id}/`);
      toast.success("Beneficio eliminado");
      closeModals(); cargarDatos();
    } catch (err) {
      toast.error("Error al eliminar beneficio");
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
    tiposBeneficio, beneficiosPadre, lineasNegocio,
  };
}
