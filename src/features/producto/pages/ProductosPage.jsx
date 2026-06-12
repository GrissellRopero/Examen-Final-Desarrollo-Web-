import { useEffect, useState } from "react";
import { obtenerProductos } from "../service/productoService";
import ProductCard from "../components/ProductCard";
function ProductosPage() {
  const [productos, setProductos] = useState([]);
  useEffect(() => {
    cargarProductos();
  }, []);
  const cargarProductos = async () => {
    try {
      const datos = await obtenerProductos();
      setProductos(datos);
    } catch (error) {
      console.error("Error al cargar productos:", error);
    }
  };
  return (
    <div>
      <h2>Productos</h2>

      <div className="products-container">
        {productos.map((producto) => (
          <ProductCard
            key={producto.id}
            producto={producto}
          />
        ))}
      </div>
    </div>
  );
}
export default ProductosPage;