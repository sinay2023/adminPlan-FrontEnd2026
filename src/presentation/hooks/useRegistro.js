import { useState } from "react";
import { registroUsuario } from "../../core/use-cases/registroUsuario.js";
import { authRepositoryImpl } from "../../infrastructure/repositories/authRepositoryImpl.js";

export function useRegistro() {
  const [formData, setFormData] = useState({
    nombres: "",
    apellidoPaterno: "",
    apellidoMaterno: "",
    email: "",
    password: "",
    fechaNacimiento: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const canRegister = formData.nombres && formData.apellidoPaterno && formData.apellidoMaterno &&
                      formData.email && formData.password;

  const submitForm = async () => {
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      await registroUsuario(authRepositoryImpl, formData);
      setSuccess("Usuario registrado correctamente");
      return true;
    } catch (err) {
      setError(err.message || "Error al registrar");
      return false;
    } finally {
      setLoading(false);
    }
  };

  return { formData, setFormData, canRegister, loading, error, success, submitForm };
}