import { useState, useEffect } from "react";


export function usePerfilUsuario() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    // Aquí normalmente vendría de un API o contexto de auth
    const storedProfile = localStorage.getItem("userProfile") || "user"; 
    setProfile(storedProfile);
  }, []);

  return profile;
}