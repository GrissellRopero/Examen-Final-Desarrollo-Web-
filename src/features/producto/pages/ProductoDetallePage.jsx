import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { obtenerProductoPorId } from "../service/ProductoService";
function ProductoDetallePage() {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [imagenPrincipal, setImagenPrincipal] =
    useState("");
  useEffect(() => {
    cargarProducto();
  }, [id]);
  const cargarProducto = async () => {
    try {
      const data =
        await obtenerProductoPorId(id);
      setProducto(data);
      if (
        data.images &&
        data.images.length > 0
      ) {
        setImagenPrincipal(data.images[0]);
      }
    } catch (error) {
      console.error(
        "Error al cargar producto",
        error
      );
    }
  };
  if (!producto) {
    return <h2>Cargando...</h2>;
  }
  return (
    <div className="detalle-page">
      <div className="detalle-card">
        <div className="miniaturas">
          {producto.images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={producto.title}
              className="miniatura"
              onClick={() =>
                setImagenPrincipal(img)
              }
            />
          ))}
        </div>
        <div className="imagen-principal-container">
          <img
            src={imagenPrincipal}
            alt={producto.title}
            className="imagen-principal"
          />
        </div>
        <div className="detalle-info">
          <p className="categoria">
            {producto.category?.name}
          </p>
          <h2>{producto.title}</h2>
          <h3>${producto.price}</h3>
          <p className="envio">Envío gratis</p>
          <div className="acerca">
            <h4>Acerca de este producto</h4>
            <p>
              {producto.description}
            </p>
          </div>
          <button className="btn-comprar">Comprar ahora</button>
          <button className="btn-carrito">Agregar al carrito</button>
        </div>
      </div>
      <div className="descripcion-box">
        <h2>Descripción</h2>
        <p>
          {producto.description}
        </p>
      </div>
    </div>
  );
}

export default ProductoDetallePage;