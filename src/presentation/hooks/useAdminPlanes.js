// Hook para la vista Admin de Planes
// Igual que usePlanes pero con catálogos sin ?linea= (superusuario) y CRUD completo.

import { useState, useEffect, useCallback } from "react";
import api from "../../infrastructure/services/api.js";
import toast from "react-hot-toast";

const normalizar = (item) => ({
  id: item.id,
  nombre_tipo_plan: item.tipo_plan?.nombre ?? "",
  nombre_tipo_producto: item.tipo_producto?.nombre ?? "Sin producto",
  estatus: item.estatus_plan?.estatus ?? "Sin estatus",
  activo: item.activo ? 1 : 0,
  _id: item.id,
});

const formVacio = {
  id_tipo_producto: "",
  id_tipo_plan: "",
  id_tipo_calculo: "",
  id_administracion_plan: "",
  id_moneda: "",
  id_cliente: "",
  id_esquema_aportacion: "",
  edad_minima: "",
  edad_maxima: "",
  plazo_minimo: "",
  plazo_maximo: "",
  id_beneficio: "",
  id_tipo_beneficio: "",
  id_beneficio_padre: "",
  activo: true,
};

export function useAdminPlanes() {
  const [vista, setVista] = useState("tabla");
  const [step, setStep] = useState(1);
  const [modoEditar, setModoEditar] = useState(false);
  const [idEditando, setIdEditando] = useState(null);

  // Tabla
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");

  // Eliminar
  const [showEliminar, setShowEliminar] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  // Catálogos
  const [productos, setProductos] = useState([]);
  const [tiposPlanes, setTiposPlanes] = useState([]);
  const [tiposCalculo, setTiposCalculo] = useState([]);
  const [gruposPlanes, setGruposPlanes] = useState([]);
  const [monedas, setMonedas] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [esquemas, setEsquemas] = useState([]);
  const [beneficios, setBeneficios] = useState([]);
  const [tiposBeneficio, setTiposBeneficio] = useState([]);
  const [beneficiosPadre, setBeneficiosPadre] = useState([]);
  const [loadingCatalogos, setLoadingCatalogos] = useState(false);

  const [formData, setFormData] = useState({ ...formVacio });

  // ── Cargar tabla ──────────────────────────────────────────────
  const cargarDatos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data: resp } = await api.get("/api/plan/", { params: { page: currentPage } });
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
  }, [currentPage]);

  useEffect(() => { cargarDatos(); }, [cargarDatos]);

  // ── Cargar catálogos (admin: sin ?linea= — superusuario) ──────
  const cargarCatalogos = useCallback(async () => {
    setLoadingCatalogos(true);
    try {
      const [
        prodResp, planResp, calcResp, grupoResp,
        monedaResp, clienteResp, esquemaResp,
        beneficioResp, tipoBeneficioResp, beneficioPadreResp,
      ] = await Promise.all([
        api.get("/api/tipo_producto/"),
        api.get("/api/tipo_plan/"),
        api.get("/api/tipo_calculo/"),
        api.get("/api/administracion_plan/"),
        api.get("/api/moneda/"),
        api.get("/api/clientes/"),
        api.get("/api/esquema_aportacion/"),
        api.get("/api/beneficio/"),
        api.get("/api/tipo_beneficio/"),
        api.get("/api/beneficio_padre/"),
      ]);
      setProductos(prodResp.data.results ?? prodResp.data);
      setTiposPlanes(planResp.data.results ?? planResp.data);
      setTiposCalculo(calcResp.data.results ?? calcResp.data);
      setGruposPlanes(grupoResp.data.results ?? grupoResp.data);
      setMonedas(monedaResp.data.results ?? monedaResp.data);
      setClientes(clienteResp.data.results ?? clienteResp.data);
      setEsquemas(esquemaResp.data.results ?? esquemaResp.data);
      setBeneficios(beneficioResp.data.results ?? beneficioResp.data);
      setTiposBeneficio(tipoBeneficioResp.data.results ?? tipoBeneficioResp.data);
      setBeneficiosPadre(beneficioPadreResp.data.results ?? beneficioPadreResp.data);
    } catch (err) {
      console.error("Error cargando catálogos:", err);
      toast.error("Error al cargar catálogos");
    } finally {
      setLoadingCatalogos(false);
    }
  }, []);

  // ── Navegación ────────────────────────────────────────────────
  const goToFormulario = () => {
    setModoEditar(false);
    setIdEditando(null);
    setFormData({ ...formVacio });
    setVista("formulario");
    setStep(1);
    cargarCatalogos();
  };

  const goToEditar = (item) => {
    setModoEditar(true);
    setIdEditando(item._id);
    // Pre-llenar el formulario con los datos del plan
    setFormData({
      id_tipo_producto: item.id_tipo_producto ?? "",
      id_tipo_plan: item.id_tipo_plan ?? "",
      id_tipo_calculo: item.id_tipo_calculo ?? "",
      id_administracion_plan: item.id_administracion_plan ?? "",
      id_moneda: item.id_moneda ?? "",
      id_cliente: item.id_cliente ?? "",
      id_esquema_aportacion: item.id_esquema_aportacion ?? "",
      edad_minima: item.edad_minima ?? "",
      edad_maxima: item.edad_maxima ?? "",
      plazo_minimo: item.plazo_minimo ?? "",
      plazo_maximo: item.plazo_maximo ?? "",
      id_beneficio: item.id_beneficio ?? "",
      id_tipo_beneficio: item.id_tipo_beneficio ?? "",
      id_beneficio_padre: item.id_beneficio_padre ?? "",
      activo: item.activo ?? true,
    });
    setVista("formulario");
    setStep(1);
    cargarCatalogos();
  };

  const goToTabla = () => {
    setVista("tabla");
    setStep(1);
    setModoEditar(false);
    setIdEditando(null);
    setFormData({ ...formVacio });
  };

  const openEliminar = (item) => { setSelectedItem(item); setShowEliminar(true); };
  const closeEliminar = () => { setShowEliminar(false); setSelectedItem(null); };

  // ── Cambios en formulario ─────────────────────────────────────
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const updated = { ...prev, [name]: value };
      if (name === "id_beneficio" && value) {
        const ben = beneficios.find((b) => b.id === parseInt(value));
        if (ben) {
          updated.id_tipo_beneficio = ben.tipo_beneficio?.id ?? ben.id_tipo_beneficio ?? "";
          updated.id_beneficio_padre = ben.beneficio_padre?.id ?? ben.id_beneficio_padre ?? "";
        }
      }
      return updated;
    });
  };

  // ── Guardar (crear o actualizar) ──────────────────────────────
  const handleGuardar = async () => {
    if (!formData.id_tipo_plan) {
      toast.error("Selecciona un tipo de plan");
      return;
    }
    const toInt = (v) => (v !== "" && v !== null && v !== undefined ? parseInt(v) : null);
    const payload = {
      id_tipo_producto: toInt(formData.id_tipo_producto),
      id_tipo_plan: toInt(formData.id_tipo_plan),
      id_tipo_calculo: toInt(formData.id_tipo_calculo),
      id_administracion_plan: toInt(formData.id_administracion_plan),
      id_moneda: toInt(formData.id_moneda),
      id_cliente: toInt(formData.id_cliente),
      id_esquema_aportacion: toInt(formData.id_esquema_aportacion),
      edad_minima: toInt(formData.edad_minima),
      edad_maxima: toInt(formData.edad_maxima),
      plazo_minimo: toInt(formData.plazo_minimo),
      plazo_maximo: toInt(formData.plazo_maximo),
      id_beneficio: toInt(formData.id_beneficio),
      activo: formData.activo === true || formData.activo === 1,
    };
    try {
      if (modoEditar && idEditando) {
        await api.put(`/api/plan/${idEditando}/`, payload);
        toast.success("Plan actualizado");
      } else {
        await api.post("/api/plan/", payload);
        toast.success("Plan guardado exitosamente");
      }
      goToTabla();
      cargarDatos();
    } catch (err) {
      toast.error(modoEditar ? "Error al actualizar el plan" : "Error al guardar el plan");
      console.error(err);
    }
  };

  const onEliminar = async () => {
    try {
      await api.delete(`/api/plan/${selectedItem._id}/`);
      toast.success("Plan eliminado");
      closeEliminar();
      cargarDatos();
    } catch (err) {
      toast.error("Error al eliminar plan");
      console.error(err);
    }
  };

  const beneficioSeleccionado = beneficios.find(
    (b) => b.id === parseInt(formData.id_beneficio)
  ) ?? null;

  return {
    vista, step, setStep, modoEditar,
    goToFormulario, goToEditar, goToTabla,
    data, loading, error,
    currentPage, totalPages, setCurrentPage,
    search, setSearch,
    formData, handleChange, handleGuardar, loadingCatalogos,
    productos, tiposPlanes, tiposCalculo, gruposPlanes,
    monedas, clientes, esquemas,
    beneficios, tiposBeneficio, beneficiosPadre, beneficioSeleccionado,
    showEliminar, selectedItem, openEliminar, closeEliminar, onEliminar,
  };
}
