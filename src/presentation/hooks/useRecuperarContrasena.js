import { useState } from "react";

export function useRecuperarContrasena() {
  const [correo, setCorreo] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);

  const handleBuscar = (e) => {
    e.preventDefault();
    if (!emailValido) return;
    setError(null);
    setShowModal(true);
  };

  const handleConfirmar = () => {
    setEnviado(true);
  };

  const handleCerrarModal = () => {
    setShowModal(false);
    setEnviado(false);
    setError(null);
  };

  return {
    correo,
    setCorreo,
    emailValido,
    showModal,
    enviado,
    loading,
    error,
    handleBuscar,
    handleConfirmar,
    handleCerrarModal,
  };
}

export default useRecuperarContrasena;
