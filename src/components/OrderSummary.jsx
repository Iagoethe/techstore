
import { Link } from "react-router-dom";

function OrderSummary({ total, itemCount }) {
  return (
    <aside className="order-summary">
      <h2>Resumo do pedido</h2>

      <p>
        Quantidade de itens: <strong>{itemCount}</strong>
      </p>

      <p className="summary-total">
        Total: R$ {Number(total).toFixed(2).replace(".", ",")}
      </p>

      <Link to="/checkout" className="checkout-button">
        Finalizar compra
      </Link>
    </aside>
  );
}

export default OrderSummary;