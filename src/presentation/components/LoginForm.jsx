import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useLoginForm } from "../hooks/useLogin.js";

export function LoginForm() {

  const {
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
  } = useLoginForm();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canLogin) return;

    const result = await handleLogin();
    console.log(result);
  };

  return (
    <form onSubmit={handleSubmit} className="login-form">

      <h1>Iniciar Sesión</h1>

      <p className="subtitle">
        Bienvenido/a a nuestro portal de gestión de seguros.
      </p>

      <label>Correo electrónico</label>
      <div className="input-group">
        <FaEnvelope className="input-icon"/>

        <input
          type="email"
          placeholder="nombredeusuario@dominioempresarial"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          required
        />
      </div>

      <label>Contraseña</label>
      <div className="input-group">
        <FaLock className="input-icon"/>

        <input
          type={showPassword ? "text" : "password"}
          placeholder="********"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          required
        />

        <span
          className="password-toggle"
          onClick={()=>setShowPassword(!showPassword)}
        >
          {showPassword ? <FaEyeSlash/> : <FaEye/>}
        </span>
      </div>

      <div className="options">
        <Link to="/recuperar-contrasena">
          ¿Has olvidado los datos de la contraseña?
          <span className="optionsHipervinculo">
            {" "}Recuperar
          </span>
        </Link>
      </div>

      <div className="options">
        <Link to="/registro">
          <span className="optionsHipervinculo">
            Crear cuenta
          </span>
        </Link>
      </div>

      {error && <p className="error">{error}</p>}

      <button
        type="submit"
        className="btn-login"
        disabled={!canLogin || loading}
      >
        {loading ? "Cargando..." : "Entrar"}
      </button>

    </form>
  );
}

export default LoginForm;