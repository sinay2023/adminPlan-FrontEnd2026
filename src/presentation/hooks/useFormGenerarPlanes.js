import { useState } from "react";

export function useFormGenerarPlanes() {
  const [activeTab, setActiveTab] = useState("general");
  const [indicadorActivo, setIndicadorActivo] = useState(false);

  const [formData, setFormData] = useState({
    mes: false,
    porcentaje: false,
  });

  const toggleIndicadorActivo = () => {
    setIndicadorActivo(!indicadorActivo);
    if (indicadorActivo) {
      setFormData({ mes: false, porcentaje: false });
    }
  };

  const handleFormChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  return {
    activeTab,
    setActiveTab,
    indicadorActivo,
    toggleIndicadorActivo,
    formData,
    handleFormChange,
  };
}

export default useFormGenerarPlanes;