import { useEffect, useState } from "react";
import { obtenerUsuarios } from "../service/UsuarioService";
import UserCard from "../components/UserCard";
function UsuariosPage() {
  const [usuarios, setUsuarios] = useState([]);
  useEffect(() => {
    cargarUsuarios();
  }, []);
  const cargarUsuarios = async () => {
    try {
      const data = await obtenerUsuarios();
      setUsuarios(data);
    } catch (error) {
      console.error(
        "Error al cargar usuarios",
        error
      );
    }
  };
  return (
    <div>
      <h2>Usuarios</h2>
      <div className="users-container">
        {usuarios.map((usuario) => (
          <UserCard
            key={usuario.id}
            usuario={usuario}
          />
        ))}
      </div>
    </div>
  );
}

export default UsuariosPage;