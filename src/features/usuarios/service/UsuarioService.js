import axios from "axios";
const URL_USUARIOS =
  "https://api.escuelajs.co/api/v1/users";
export const obtenerUsuarios = async () => {
  const respuesta = await axios.get(
    URL_USUARIOS
  );
  return respuesta.data;
};