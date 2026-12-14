
import { createContext, useContext, useEffect, useState } from "react";

// Cria o contexto do carrinho
const CartContext = createContext();

// Provedor que compartilha os dados do carrinho
export function CartProvider({ children }) {
  // Recupera o carrinho salvo no navegador
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("techstore-cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Salva automaticamente o carrinho no LocalStorage
  useEffect(() => {
    localStorage.setItem("techstore-cart", JSON.stringify(cart));
  }, [cart]);

  // Adiciona um produto ao carrinho
  function addToCart(product) {
    setCart((currentCart) => {
      const existingProduct = currentCart.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...currentCart, { ...product, quantity: 1 }];
    });
  }

  // Remove um produto do carrinho
  function removeFromCart(productId) {
    setCart((currentCart) =>
      currentCart.filter((item) => item.id !== productId)
    );
  }

  // Altera a quantidade de um produto
  function updateQuantity(productId, quantity) {
    if (quantity < 1) return;

    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === productId
          ? { ...item, quantity }
          : item
      )
    );
  }

  // Esvazia o carrinho
  function clearCart() {
    setCart([]);
  }

  // Calcula a quantidade total de itens
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Calcula o valor total da compra
  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// Hook para acessar o carrinho em qualquer componente
export function useCart() {
  return useContext(CartContext);
}
