
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="not-found">
      <h1>404</h1>
      <h2>Página não encontrada</h2>
      <p>Desculpe, não encontramos a página que você está procurando.</p>

      <Link to="/">Voltar para a página inicial</Link>
    </main>
  );
}

export default NotFound;