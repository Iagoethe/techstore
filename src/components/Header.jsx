
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Header() {
  const { cartCount } = useCart();

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          TechStore
        </Link>

        <nav className="navigation">
          <Link to="/">Início</Link>

          <Link to="/carrinho" className="cart-link">
            Carrinho
            <span className="cart-count">{cartCount}</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
