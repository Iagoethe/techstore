
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [success, setSuccess] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    if (cart.length === 0) {
      return;
    }

    setSuccess(true);
    clearCart();
  }

  if (success) {
    return (
      <main className="checkout-page">
        <h1>Pedido realizado com sucesso!</h1>
        <p>Obrigado pela sua compra, {name}.</p>
        <p>Esta foi uma simulação de compra da TechStore.</p>

        <Link to="/">Voltar à loja</Link>
      </main>
    );
  }

  if (cart.length === 0) {
    return (
      <main className="checkout-page">
        <h1>Não há produtos para finalizar.</h1>
        <Link to="/">Voltar à loja</Link>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <h1>Finalizar compra</h1>

      <section className="checkout-summary">
        <h2>Resumo do pedido</h2>
        <p>
            Quantidade de produtos:{" "}
            {cart.reduce((total, item) => total + item.quantity, 0)}
        </p>
        <p>
          Total: R$ {Number(cartTotal).toFixed(2).replace(".", ",")}
        </p>
      </section>

      <form className="checkout-form" onSubmit={handleSubmit}>
        <label htmlFor="name">Nome completo:</label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />

        <label htmlFor="email">E-mail:</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <label htmlFor="address">Endereço:</label>
        <input
          id="address"
          type="text"
          value={address}
          onChange={(event) => setAddress(event.target.value)}
          required
        />

        <button type="submit" className="checkout-button">
          Confirmar pedido
        </button>
      </form>
    </main>
  );
}

export default Checkout;