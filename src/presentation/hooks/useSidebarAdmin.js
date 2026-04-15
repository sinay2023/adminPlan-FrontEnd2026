import { useState } from "react";

export function useSidebarAdmin() {
  const [openGeneracion, setOpenGeneracion] = useState(false);
  const [openBeneficios, setOpenBeneficios] = useState(false);
  const [openGeneral, setOpenGeneral] = useState(false);
  const [openEmisor, setOpenEmisor] = useState(false);
  const [openPlanes, setOpenPlanes] = useState(false);

  const [showDevMessage, setShowDevMessage] = useState(false);

  const handleDevClick = (e) => {
    e.preventDefault();
    setShowDevMessage(true);

    setTimeout(() => {
      setShowDevMessage(false);
    }, 2000);
  };

  return {
    openGeneracion,
    setOpenGeneracion,
    openBeneficios,
    setOpenBeneficios,
    openGeneral,
    setOpenGeneral,
    openEmisor,
    setOpenEmisor,
    openPlanes,
    setOpenPlanes,
    showDevMessage,
    handleDevClick,
  };
}