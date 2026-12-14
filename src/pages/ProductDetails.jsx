
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getProductById } from "../services/api";
import { useCart } from "../context/CartContext";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProduct() {
      setLoading(true);
      setError("");

      try {
        const data = await getProductById(id);
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadProduct();
  }, [id]);

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;
  if (!product) return <p>Produto não encontrado.</p>;

  return (
    <main className="product-details">
      <img src={product.image} alt={product.title} />

      <div className="product-details-info">
        <span className="product-category">{product.category}</span>

        <h1>{product.title}</h1>

        <p>{product.description}</p>

        <p className="product-price">
          R$ {Number(product.price).toFixed(2).replace(".", ",")}
        </p>

        <p>
          Avaliação: {product.rating?.rate ?? "Não disponível"}
        </p>

        <button
          className="add-button"
          onClick={() => addToCart(product)}
        >
          Adicionar ao carrinho
        </button>

        <Link to="/" className="back-link">
          Voltar aos produtos
        </Link>
      </div>
    </main>
  );
}

export default ProductDetails;