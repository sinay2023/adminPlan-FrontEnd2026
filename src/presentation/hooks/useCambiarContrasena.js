import { useState, useEffect } from "react";

export function useCambiarContrasena() {

  const [actual, setActual] = useState("");
  const [nueva, setNueva] = useState("");
  const [confirmar, setConfirmar] = useState("");

  const [showActual, setShowActual] = useState(false);
  const [showNueva, setShowNueva] = useState(false);
  const [showConfirmar, setShowConfirmar] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const [canChangePassword, setCanChangePassword] = useState(false);

  useEffect(() => {

    setCanChangePassword(
      actual.trim() !== "" &&
      nueva.trim() !== "" &&
      confirmar.trim() !== ""
    );

  }, [actual, nueva, confirmar]);

  const handleChangePassword = async () => {

    setLoading(true);
    setError(null);
    setSuccess(null);

    if (nueva.length < 6) {
      setError("La nueva contraseña debe tener al menos 6 caracteres");
      setLoading(false);
      return;
    }

    if (nueva !== confirmar) {
      setError("Las contraseñas no coinciden");
      setLoading(false);
      return;
    }

    try {

      const res = await fetch("http://localhost/cambiar-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          actual,
          nueva
        })
      });

      const data = await res.json();

      if (data.success) {

        setSuccess("Contraseña actualizada correctamente");

        setActual("");
        setNueva("");
        setConfirmar("");

      } else {

        setError(data.message || "Error al cambiar contraseña");

      }

    } catch {

      setError("Error de conexión con el servidor");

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

    showActual,
    setShowActual,

    showNueva,
    setShowNueva,

    showConfirmar,
    setShowConfirmar,

    loading,
    error,
    success,

    canChangePassword,
    handleChangePassword
  };

}