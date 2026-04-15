// Hook de Mantenimiento: Producto (TipoProducto)
// Conecta con el endpoint /api/tipo_producto/ del backend Django

import { useState, useEffect, useCallback } from "react";
import api from "../../infrastructure/services/api.js";
import toast from "react-hot-toast";

const normalizar = (item) => ({
  id_producto: item.id,
  nombre_producto: item.nombre_tipo_producto,
  descripcion: item.descripcion_producto,
  activo: item.activo ? 1 : 0,
  // tipo_calculo viene como objeto anidado en lectura
  id_tipo_calculo: item.tipo_calculo?.id ?? item.id_tipo_calculo ?? "",
  id_linea_negocio: item.linea_negocio?.id ?? item.id_linea_negocio ?? "",
  _id: item.id,
});

const toPayload = (form) => ({
  nombre_tipo_producto: form.nombre_producto,
  descripcion_producto: form.descripcion,
  activo: form.activo === 1 || form.activo === true,
  id_tipo_calculo: parseInt(form.id_tipo_calculo) || null,
  id_linea_negocio: parseInt(form.id_linea_negocio) || null,
});

/* ── DATOS MOCK comentados ────────────────────────────────────────
const data = [
  { id_producto: "100", nombre_producto: "Tradicional", descripcion: "Planes con valores garantizados y primas niveladas (no dependen de fondos de inversión).", activo: 1, id_tipo_calculo: "100" },
  { id_producto: "200", nombre_producto: "Universal", descripcion: "Flexibilidad en pagos y suma asegurada; cuenta con un fondo de ahorro con tasa de interés técnica.", activo: 1, id_tipo_calculo: "100" },
  { id_producto: "300", nombre_producto: "Universal Variable", descripcion: "El ahorro se invierte en portafolios dinámicos (Renta Variable/Fija) según el perfil del cliente.", activo: 0, id_tipo_calculo: "200" },
];
const totalPages = 1;
── FIN DATOS MOCK ── */

export function useMantenimientoProducto() {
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

  const [tiposCalculo, setTiposCalculo] = useState([]);
  const [lineasNegocio, setLineasNegocio] = useState([]);

  const cargarDatos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = { page: currentPage };
      if (search.trim()) params.search = search.trim();
      const { data: resp } = await api.get('/api/tipo_producto/', { params });
      const items = resp.results ?? resp;
      const totalItems = resp.count ?? items.length;
      setTotalPages(Math.max(1, Math.ceil(totalItems / 10)));
      setData(items.map(normalizar));
    } catch (err) {
      setError("Error al cargar productos");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [currentPage, search]);

  useEffect(() => { setCurrentPage(1); }, [search]);
  useEffect(() => { cargarDatos(); }, [cargarDatos]);

  useEffect(() => {
    Promise.all([
      api.get("/api/tipo_calculo/"),
      api.get("/api/lineas_negocio/"),
    ]).then(([calcResp, lineaResp]) => {
      setTiposCalculo(calcResp.data.results ?? calcResp.data);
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
      await api.post('/api/tipo_producto/', toPayload(formData));
      toast.success("Producto creado");
      closeModals(); cargarDatos();
    } catch (err) {
      toast.error("Error al crear producto");
      console.error(err);
    }
  };

  const onActualizar = async (formData) => {
    try {
      await api.put(`/api/tipo_producto/${selectedItem._id}/`, toPayload(formData));
      toast.success("Producto actualizado");
      closeModals(); cargarDatos();
    } catch (err) {
      toast.error("Error al actualizar producto");
      console.error(err);
    }
  };

  const onEliminar = async () => {
    try {
      await api.delete(`/api/tipo_producto/${selectedItem._id}/`);
      toast.success("Producto eliminado");
      closeModals(); cargarDatos();
    } catch (err) {
      toast.error("Error al eliminar producto");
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
    tiposCalculo, lineasNegocio,
  };
}
