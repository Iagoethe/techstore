
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <article className="product-card">
      <Link to={`/produto/${product.id}`} className="product-image-link">
        <img
          src={product.image}
          alt={product.title}
          className="product-image"
        />
      </Link>

      <div className="product-info">
        <h3>{product.title}</h3>

        <p className="product-price">
          R$ {Number(product.price).toFixed(2).replace(".", ",")}
        </p>

        <div className="product-actions">
          <Link to={`/produto/${product.id}`} className="details-button">
            Ver detalhes
          </Link>

          <button
            className="add-button"
            onClick={() => addToCart(product)}
          >
            Adicionar
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;