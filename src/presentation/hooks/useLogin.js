import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../core/use-cases/loginUser.js";
import { authRepositoryImpl } from "../../infrastructure/repositories/authRepositoryImpl.js";

export function useLoginForm() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [canLogin, setCanLogin] = useState(false);

  useEffect(() => {
    setCanLogin(
      email.trim() !== "" &&
      password.trim() !== ""
    );
  }, [email, password]);

  const handleLogin = async () => {

    setLoading(true);
    setError(null);

    try {

      const result = await loginUser(
        authRepositoryImpl,
        email,
        password
      );

      // Redirigir según el rol devuelto por el backend
      const rol = result?.usuario?.rol;
      if (rol === 'admin') {
        navigate('/mantenimiento-linea-negocio');
      } else {
        navigate('/linea-negocio');
      }

      return result;

    } catch (err) {

      console.error(err);
      setError("Credenciales incorrectas o error del servidor");
      return null;

    } finally {

      setLoading(false);

    }

  };

  return {
    email,
    setEmail,
    password,
    setPassword,

    showPassword,
    setShowPassword,

    loading,
    error,
    canLogin,
    handleLogin
  };
}

export default useLoginForm;
