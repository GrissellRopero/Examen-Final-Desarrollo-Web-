import axios from "axios";
const URL_PRODUCTOS =
  "https://api.escuelajs.co/api/v1/products";
export const obtenerProductos = async () => {
  const respuesta = await axios.get(URL_PRODUCTOS);
  return respuesta.data;
};
export const obtenerProductoPorId = async (id) => {
  const respuesta = await axios.get(
    `${URL_PRODUCTOS}/${id}`
  );
  return respuesta.data;
};