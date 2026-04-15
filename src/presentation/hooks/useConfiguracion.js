import { useState } from "react";

export function useConfiguracion() {
  const [tab, setTab] = useState("dashboard");

  const goToGestionConfig = () => {
    setTab("gestion_config");
  };

  const goToDashboard = () => {
    setTab("dashboard");
  };

  return {
    tab,
    setTab,
    goToGestionConfig,
    goToDashboard,
  };
}