export async function registroUsuario(authRepository, formData) {
  const {
    nombres,
    apellidoPaterno,
    apellidoMaterno,
    email,
    password,
    fechaNacimiento,
    roles,
    permisos,
  } = formData;

  if (!nombres || !email || !password) {
    throw new Error("Faltan campos obligatorios");
  }

  if (nombres.length < 1 || nombres.length > 20){
    throw new Error("El nombre debe contener más de un caracter y menos de veinte");
  }

  if (apellidoMaterno.length < 1 || apellidoMaterno.length > 20){
    throw new Error("El apellido materno debe contener más de un caracter y menos de veinte");
  }

  if (apellidoPaterno.length < 1 || apellidoPaterno.length > 20){
    throw new Error("El apellido paterno debe contener más de un caracter y menos de veinte");
  }  

  function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const dominioPermitido = "qait.com.mx";

    if (!regex.test(email)) return false;

    const dominio = email.split("@")[1].toLowerCase();

    return dominioPermitido.includes(dominio);
  }

  if(!validarEmail(email)){
    throw new Error("Se requiere un dominio valido"); 
  }

  function validarPassword(password) {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&.#_\-])[A-Za-z\d@$!%*?&.#_\-]{8,}$/;
    return regex.test(password);
  }

  if(!validarPassword(password)){
    throw new Error("La contraseña debe tener al menos una letra mayúscula, minúscula, un número y un caracter especial (8 caracteres como mínimo)");
  }

  return await authRepository.register({
    nombres,
    apellidoPaterno,
    apellidoMaterno,
    email,
    password,
    fechaNacimiento,
    roles,
    permisos,
  });
}