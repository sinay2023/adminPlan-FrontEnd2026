import { FaUser, FaEnvelope, FaLock, FaCalendar, FaEye, FaEyeSlash } from "react-icons/fa";
import { useRegistro } from "../hooks/useRegistro.js";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export function RegistroForm() {
  const { formData, setFormData, canRegister, loading, error, submitForm } = useRegistro();
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await submitForm();
    if (result) navigate("/");
  };

  return (
    <form onSubmit={handleSubmit} className="login-form">

      <h1>Registro</h1>
      <p className="subtitle">Crea tu cuenta</p>

      <div className="plan_form_register">

        <div className="input-group">
          <FaUser className="input-icon"/>
          <input
            type="text"
            placeholder="Nombre(s)"
            value={formData.nombres}
            onChange={(e)=> setFormData({...formData, nombres: e.target.value})}
          />
        </div>

        <div className="input-group">
          <FaUser className="input-icon"/>
          <input
            type="text"
            placeholder="Apellido Paterno"
            value={formData.apellidoPaterno}
            onChange={(e)=> setFormData({...formData, apellidoPaterno: e.target.value})}
          />
        </div>

      </div>

      <div className="input-group">
        <FaUser className="input-icon"/>
        <input
          type="text"
          placeholder="Apellido Materno"
          value={formData.apellidoMaterno}
          onChange={(e)=> setFormData({...formData, apellidoMaterno: e.target.value})}
        />
      </div>

      <label>Correo electrónico</label>
      <div className="input-group">
        <FaEnvelope className="input-icon"/>
        <input
          type="email"
          placeholder="nombredeusuario@dominioempresarial"
          value={formData.email}
          onChange={(e)=> setFormData({...formData, email: e.target.value})}
        />
      </div>

      <label>Contraseña</label>
      <div className="input-group">
        <FaLock className="input-icon"/>
        <input
          type={showPassword ? "text" : "password"}
          placeholder="********"
          value={formData.password}
          onChange={(e)=> setFormData({...formData, password: e.target.value})}
        />
        <span className="password-toggle" onClick={()=>setShowPassword(!showPassword)}>
          {showPassword ? <FaEyeSlash/> : <FaEye/>}
        </span>
      </div>

      <label>Fecha de nacimiento</label>
      <div className="input-group">
        <FaCalendar className="input-icon"/>
        <input
          type="date"
          value={formData.fechaNacimiento}
          onChange={(e)=> setFormData({...formData, fechaNacimiento: e.target.value})}
        />
      </div>

      {error && <p className="error">{error}</p>}

      <button
        type="submit"
        className="btn-login"
        disabled={!canRegister || loading}
      >
        {loading ? "Cargando..." : "Regístrate"}
      </button>

    </form>
  );
}