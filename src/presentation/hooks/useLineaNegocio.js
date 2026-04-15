import { useState, useEffect } from "react";
import api from "../../infrastructure/services/api";

export function useLineaNegocio() {
  const [tab, setTab] = useState("dashboard");
  const [lineas, setLineas] = useState([]);
  const [loadingLineas, setLoadingLineas] = useState(false);

  useEffect(() => {
    setLoadingLineas(true);
    api
      .get("/api/lineas_negocio/?page_size=100")
      .then((res) => setLineas(res.data.results ?? res.data))
      .catch(() => {})
      .finally(() => setLoadingLineas(false));
  }, []);

  const goToGestionPlanes = () => setTab("gestion_planes");
  const goToDashboard = () => setTab("dashboard");

  return {
    tab,
    setTab,
    goToGestionPlanes,
    goToDashboard,
    lineas,
    loadingLineas,
  };
}

export default useLineaNegocio;
