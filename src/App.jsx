
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <>
      <Header />

      <Routes>
        {/* Página inicial */}
        <Route path="/" element={<Home />} />

        {/* Detalhes de um produto */}
        <Route path="/produto/:id" element={<ProductDetails />} />

        {/* Carrinho de compras */}
        <Route path="/carrinho" element={<Cart />} />

        {/* Finalização da compra */}
        <Route path="/checkout" element={<Checkout />} />

        {/* Página para endereços inexistentes */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;