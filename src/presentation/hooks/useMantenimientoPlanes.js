// Hook de Mantenimiento: Plan
// Conecta con el endpoint /api/plan/ del backend Django

import { useState, useEffect, useCallback } from "react";
import api from "../../infrastructure/services/api.js";
import toast from "react-hot-toast";

const normalizar = (item) => ({
  id: item.id,
  nombre_tipo_plan: item.tipo_plan?.nombre ?? "",
  nombre_tipo_producto: item.tipo_producto?.nombre ?? "",
  estatus: item.estatus_plan?.estatus ?? "",
  activo: item.activo ? 1 : 0,
  id_tipo_producto: item.id_tipo_producto ?? "",
  id_tipo_plan: item.id_tipo_plan ?? "",
  id_estatus_plan: item.id_estatus_plan ?? "",
  id_tipo_calculo: item.id_tipo_calculo ?? "",
  id_administracion_plan: item.id_administracion_plan ?? "",
  id_moneda: item.id_moneda ?? "",
  id_cliente: item.id_cliente ?? "",
  id_esquema_aportacion: item.id_esquema_aportacion ?? "",
  id_beneficio: item.id_beneficio ?? "",
  edad_minima: item.edad_minima ?? "",
  edad_maxima: item.edad_maxima ?? "",
  plazo_minimo: item.plazo_minimo ?? "",
  plazo_maximo: item.plazo_maximo ?? "",
  _id: item.id,
});

const toInt = (v) => (v !== "" && v !== null && v !== undefined ? parseInt(v) : null);

const toPayload = (form) => ({
  id_tipo_producto: toInt(form.id_tipo_producto),
  id_tipo_plan: toInt(form.id_tipo_plan),
  id_estatus_plan: toInt(form.id_estatus_plan),
  id_tipo_calculo: toInt(form.id_tipo_calculo),
  id_administracion_plan: toInt(form.id_administracion_plan),
  id_moneda: toInt(form.id_moneda),
  id_cliente: toInt(form.id_cliente),
  id_esquema_aportacion: toInt(form.id_esquema_aportacion),
  id_beneficio: toInt(form.id_beneficio),
  edad_minima: toInt(form.edad_minima),
  edad_maxima: toInt(form.edad_maxima),
  plazo_minimo: toInt(form.plazo_minimo),
  plazo_maximo: toInt(form.plazo_maximo),
  activo: form.activo === 1 || form.activo === true,
});

export function useMantenimientoPlanes() {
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

  const [tiposPlanes, setTiposPlanes] = useState([]);
  const [tiposProducto, setTiposProducto] = useState([]);
  const [estatuses, setEstatuses] = useState([]);
  const [tiposCalculo, setTiposCalculo] = useState([]);
  const [gruposPlanes, setGruposPlanes] = useState([]);
  const [monedas, setMonedas] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [esquemas, setEsquemas] = useState([]);
  const [beneficios, setBeneficios] = useState([]);

  const cargarDatos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = { page: currentPage };
      if (search.trim()) params.search = search.trim();
      const { data: resp } = await api.get("/api/plan/", { params });
      const items = resp.results ?? resp;
      const totalItems = resp.count ?? items.length;
      setTotalPages(Math.max(1, Math.ceil(totalItems / 10)));
      setData(items.map(normalizar));
    } catch (err) {
      setError("Error al cargar planes");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [currentPage, search]);

  useEffect(() => { setCurrentPage(1); }, [search]);
  useEffect(() => { cargarDatos(); }, [cargarDatos]);

  useEffect(() => {
    Promise.all([
      api.get("/api/tipo_plan/"),
      api.get("/api/tipo_producto/"),
      api.get("/api/estatusPlan/"),
      api.get("/api/tipo_calculo/"),
      api.get("/api/administracion_plan/"),
      api.get("/api/moneda/"),
      api.get("/api/clientes/"),
      api.get("/api/esquema_aportacion/"),
      api.get("/api/beneficio/"),
    ]).then(([tpResp, prodResp, estatusResp, calcResp, grupoResp, monedaResp, clienteResp, esquemaResp, benefResp]) => {
      setTiposPlanes(tpResp.data.results ?? tpResp.data);
      setTiposProducto(prodResp.data.results ?? prodResp.data);
      setEstatuses(estatusResp.data.results ?? estatusResp.data);
      setTiposCalculo(calcResp.data.results ?? calcResp.data);
      setGruposPlanes(grupoResp.data.results ?? grupoResp.data);
      setMonedas(monedaResp.data.results ?? monedaResp.data);
      setClientes(clienteResp.data.results ?? clienteResp.data);
      setEsquemas(esquemaResp.data.results ?? esquemaResp.data);
      setBeneficios(benefResp.data.results ?? benefResp.data);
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
      await api.post("/api/plan/", toPayload(formData));
      toast.success("Plan creado");
      closeModals(); cargarDatos();
    } catch (err) {
      toast.error("Error al crear plan");
      console.error(err);
    }
  };

  const onActualizar = async (formData) => {
    try {
      await api.put(`/api/plan/${selectedItem._id}/`, toPayload(formData));
      toast.success("Plan actualizado");
      closeModals(); cargarDatos();
    } catch (err) {
      toast.error("Error al actualizar plan");
      console.error(err);
    }
  };

  const onEliminar = async () => {
    try {
      await api.delete(`/api/plan/${selectedItem._id}/`);
      toast.success("Plan eliminado");
      closeModals(); cargarDatos();
    } catch (err) {
      toast.error("Error al eliminar plan");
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
    tiposPlanes, tiposProducto, estatuses, tiposCalculo,
    gruposPlanes, monedas, clientes, esquemas, beneficios,
  };
}
