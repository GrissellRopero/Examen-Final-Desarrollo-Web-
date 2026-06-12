import { Link } from "react-router-dom";
function ProductCard({ producto }) {
  const imagen =
    producto.images &&
    producto.images.length > 0
      ? producto.images[0]
      : "https://placehold.co/600x400";
  return (
    <Link
      to={`/producto/${producto.id}`}
      className="product-link"
    >
      <div className="product-card">
        <img
          src={imagen}
          alt={producto.title}
          className="product-image"
          onError={(e) => {
            e.target.src =
              "https://placehold.co/600x400";
          }}
        />
        <h3>{producto.title}</h3>
        <p className="product-description">
          {producto.description}
        </p>
        <p className="product-price">
          ${producto.price}
        </p>
      </div>
    </Link>
  );
}
export default ProductCard;