import { useState, useEffect } from "react";
import { authRepositoryImpl } from "../../infrastructure/repositories/authRepositoryImpl.js";

export function useCambiarContrasenaAntigua() {
  const [actual, setActual] = useState("");
  const [nueva, setNueva] = useState("");
  const [confirmar, setConfirmar] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [canSubmit, setCanSubmit] = useState(false);

  // Validación: todos los campos llenos y nueva === confirmar
  useEffect(() => {
    const passwordsValid =
      actual.trim() !== "" &&
      nueva.trim() !== "" &&
      confirmar.trim() !== "" &&
      nueva === confirmar &&
      nueva.length >= 8;
    setCanSubmit(passwordsValid);
  }, [actual, nueva, confirmar]);

  const handleChangePassword = async () => {
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      if (nueva !== confirmar) throw new Error("Las contraseñas no coinciden");
      if (nueva.length < 8) throw new Error("La nueva contraseña debe tener al menos 8 caracteres");

      // Llamada al repositorio para cambiar contraseña
      await authRepositoryImpl.changePasswordFull(actual, nueva);

      setSuccess("Contraseña cambiada correctamente");
      setActual("");
      setNueva("");
      setConfirmar("");
      return true;
    } catch (err) {
      setError(err.message || "Error al cambiar contraseña");
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    actual,
    setActual,
    nueva,
    setNueva,
    confirmar,
    setConfirmar,
    loading,
    error,
    success,
    canSubmit,
    handleChangePassword,
  };
}