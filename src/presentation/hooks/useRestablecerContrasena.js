import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { authRepositoryImpl } from "../../infrastructure/repositories/authRepositoryImpl.js";

export function useRestablecerContrasena() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const token = searchParams.get("token") ?? "";

  const [nueva, setNueva] = useState("");
  const [confirmar, setConfirmar] = useState("");
  const [showNueva, setShowNueva] = useState(false);
  const [showConfirmar, setShowConfirmar] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const canSubmit = nueva.trim() !== "" && confirmar.trim() !== "" && !!token;

  const handleRestablecer = async (e) => {
    e.preventDefault();
    if (!canSubmit) return;

    if (nueva.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres");
      return;
    }
    if (nueva !== confirmar) {
      setError("Las contraseñas no coinciden");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      await authRepositoryImpl.confirmarPassword(token, nueva);
      toast.success("Contraseña actualizada correctamente");
      navigate("/");
    } catch (err) {
      const msg = err.response?.data?.mensaje
        || err.response?.data?.estado
        || err.message
        || "Error al restablecer la contraseña";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return {
    nueva, setNueva,
    confirmar, setConfirmar,
    showNueva, setShowNueva,
    showConfirmar, setShowConfirmar,
    loading, error, canSubmit,
    handleRestablecer,
  };
}
