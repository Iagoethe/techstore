
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import CartItem from "../components/CartItem";
import OrderSummary from "../components/OrderSummary";

function Cart() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    cartCount,
    cartTotal,
  } = useCart();

  return (
    <main className="cart-page">
      <h1>Meu carrinho</h1>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <p>Seu carrinho está vazio.</p>
          <Link to="/">Continuar comprando</Link>
        </div>
      ) : (
        <div className="cart-layout">
          <section className="cart-items">
            {cart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                removeFromCart={removeFromCart}
                updateQuantity={updateQuantity}
              />
            ))}
          </section>

          <OrderSummary
            total={cartTotal}
            itemCount={cartCount}
          />
        </div>
      )}
    </main>
  );
}

export default Cart;