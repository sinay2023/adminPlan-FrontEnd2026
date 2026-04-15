import { useState } from "react";

export function useDevToast() {
  const [mostrarMensajeDev, setMostrarMensajeDev] = useState(false);

  const mostrarDevToast = (e) => {
    if (e) e.preventDefault();

    setMostrarMensajeDev(true);

    setTimeout(() => {
      setMostrarMensajeDev(false);
    }, 2000);
  };

  return {
    mostrarMensajeDev,
    mostrarDevToast,
  };
}