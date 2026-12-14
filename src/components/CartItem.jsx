
function CartItem({ item, removeFromCart, updateQuantity }) {
  return (
    <article className="cart-item">
      <img
        src={item.image}
        alt={item.title}
        className="cart-item-image"
      />

      <div className="cart-item-info">
        <h3>{item.title}</h3>

        <p>
          R$ {Number(item.price).toFixed(2).replace(".", ",")}
        </p>

        <div className="quantity-control">
          <label htmlFor={`quantity-${item.id}`}>
            Quantidade:
          </label>

          <input
            id={`quantity-${item.id}`}
            type="number"
            min="1"
            value={item.quantity}
            onChange={(event) =>
              updateQuantity(item.id, Number(event.target.value))
            }
          />
        </div>

        <button
          className="remove-button"
          onClick={() => removeFromCart(item.id)}
        >
          Remover
        </button>
      </div>
    </article>
  );
}

export default CartItem;