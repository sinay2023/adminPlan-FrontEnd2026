import { useState } from "react";
import { authRepositoryImpl } from "../../infrastructure/repositories/authRepositoryImpl.js";

export function useNuevaContrasena() {
  const [nueva, setNueva] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const handleChangePassword = async () => {
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      if (nueva.length < 8) throw new Error("La contraseña debe tener al menos 8 caracteres");
      await authRepositoryImpl.changePasswordNueva(nueva);

      setSuccess("Contraseña cambiada correctamente");
      setNueva("");
      return true;
    } catch (err) {
      setError(err.message || "Error al cambiar contraseña");
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    nueva,
    setNueva,
    loading,
    error,
    success,
    handleChangePassword,
  };
}

export default useNuevaContrasena;