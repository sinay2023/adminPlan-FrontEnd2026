// Hook principal de la vista de Planes (usuario)
// Gestiona: tabla de planes + navegación al formulario multi-paso

import { useState, useEffect, useCallback } from "react";
import api from "../../infrastructure/services/api.js";
import toast from "react-hot-toast";

// ── Normalización de respuesta API → campos frontend ─────────────
const normalizar = (item) => ({
  id: item.id,
  nombre_tipo_plan: item.tipo_plan?.nombre ?? "",
  nombre_tipo_producto: item.tipo_producto?.nombre ?? "",
  estatus: item.estatus_plan?.estatus ?? "",
  activo: item.activo ? 1 : 0,
  _id: item.id,
});

export function usePlanes() {
  // ── Vista activa ──────────────────────────────────────────────
  const [vista, setVista] = useState("tabla"); // "tabla" | "formulario"
  const [step, setStep] = useState(1);          // 1=General, 2=Beneficios

  // ── Tabla de planes ───────────────────────────────────────────
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");

  // ── Catálogos para formulario ─────────────────────────────────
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

  // ── Datos del formulario ──────────────────────────────────────
  const [formData, setFormData] = useState({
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
  });

  // ── Resetear página al cambiar búsqueda ───────────────────────
  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  // ── Cargar planes ─────────────────────────────────────────────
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

  useEffect(() => {
    cargarDatos();
  }, [cargarDatos]);

  // ── Cargar catálogos (solo cuando entra al formulario) ────────
  const cargarCatalogos = useCallback(async () => {
    setLoadingCatalogos(true);
    try {
      const [
        prodResp, planResp, calcResp, grupoResp,
        monedaResp, clienteResp, esquemaResp,
        beneficioResp, tipoBeneficioResp, beneficioPadreResp,
      ] = await Promise.all([
        api.get("/api/tipo_producto/", { params: { linea: "LVI" } }),
        api.get("/api/tipo_plan/", { params: { linea: "LVI" } }),
        api.get("/api/tipo_calculo/"),
        api.get("/api/administracion_plan/"),
        api.get("/api/moneda/"),
        api.get("/api/clientes/"),
        api.get("/api/esquema_aportacion/"),
        api.get("/api/beneficio/", { params: { linea: "LVI" } }),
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
    setVista("formulario");
    setStep(1);
    cargarCatalogos();
  };

  const goToTabla = () => {
    setVista("tabla");
    setStep(1);
    setFormData({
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
    });
  };

  // ── Cambios en formulario ─────────────────────────────────────
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const updated = { ...prev, [name]: value };

      // Cuando se selecciona un Beneficio, auto-llenar Tipo y Padre
      if (name === "id_beneficio" && value) {
        const ben = beneficios.find((b) => b.id === parseInt(value));
        if (ben) {
          updated.id_tipo_beneficio =
            ben.tipo_beneficio?.id ?? ben.id_tipo_beneficio ?? "";
          updated.id_beneficio_padre =
            ben.beneficio_padre?.id ?? ben.id_beneficio_padre ?? "";
        }
      }
      return updated;
    });
  };

  // ── Pasos del formulario ──────────────────────────────────────
  const handleSiguiente = () => setStep(2);
  const handleAnterior = () => setStep(1);

  // ── Guardar plan ──────────────────────────────────────────────
  const handleGuardar = async () => {
    if (!formData.id_tipo_plan) {
      toast.error("Selecciona un tipo de plan");
      return;
    }
    try {
      const toInt = (v) => (v ? parseInt(v) : null);
      const payload = {
        id_tipo_producto: toInt(formData.id_tipo_producto),
        id_tipo_plan: toInt(formData.id_tipo_plan),
        id_estatus_plan: 1,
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
        activo: true,
      };
      await api.post("/api/plan/", payload);
      toast.success("Plan guardado exitosamente");
      goToTabla();
      cargarDatos();
    } catch (err) {
      toast.error("Error al guardar el plan");
      console.error(err);
    }
  };

  // ── Beneficio seleccionado (para mostrar datos derivados) ─────
  const beneficioSeleccionado = beneficios.find(
    (b) => b.id === parseInt(formData.id_beneficio)
  ) ?? null;

  return {
    // Vista / navegación
    vista,
    step,
    setStep,
    goToFormulario,
    goToTabla,
    handleSiguiente,
    handleAnterior,

    // Tabla
    data,
    loading,
    error,
    currentPage,
    totalPages,
    setCurrentPage,
    search,
    setSearch,

    // Formulario
    formData,
    handleChange,
    handleGuardar,
    loadingCatalogos,

    // Catálogos
    productos,
    tiposPlanes,
    tiposCalculo,
    gruposPlanes,
    monedas,
    clientes,
    esquemas,
    beneficios,
    tiposBeneficio,
    beneficiosPadre,
    beneficioSeleccionado,
  };
}
