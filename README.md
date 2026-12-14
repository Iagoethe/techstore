# TechStore — E-commerce Simplificado

## 1. Sobre o projeto

A TechStore é uma aplicação web de comércio eletrônico desenvolvida como projeto acadêmico, utilizando React e Vite.

O sistema simula uma loja virtual, permitindo que os usuários visualizem produtos, consultem detalhes, realizem pesquisas, filtrem produtos por categoria e preço, adicionem itens ao carrinho e simulem a finalização de uma compra.

Os produtos são obtidos por meio da Fake Store API.

## 2. Tecnologias utilizadas

- **React:** biblioteca JavaScript utilizada para construir a interface.
- **Vite:** ferramenta utilizada para criação e execução do projeto.
- **JavaScript:** linguagem utilizada para implementar as funcionalidades.
- **React Router DOM:** gerenciamento das rotas e navegação entre páginas.
- **CSS3:** estilização e responsividade da aplicação.
- **LocalStorage:** armazenamento dos produtos do carrinho no navegador.
- **Fake Store API:** fonte externa dos dados dos produtos.
- **ESLint:** ferramenta de verificação e padronização do código.

## 3. Funcionalidades

- Listagem de produtos obtidos por API.
- Visualização dos detalhes de cada produto.
- Pesquisa de produtos pelo nome.
- Filtro por categoria.
- Filtro por preço máximo.
- Adição de produtos ao carrinho.
- Alteração da quantidade de produtos.
- Remoção de produtos do carrinho.
- Cálculo automático do valor total.
- Persistência do carrinho utilizando LocalStorage.
- Resumo do pedido.
- Simulação da finalização da compra.
- Página de erro 404.
- Interface responsiva para diferentes tamanhos de tela.

## 4. Estrutura do projeto

```text
techstore/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── context/
│   │   ├── CartContext.jsx
│   │   └── useCart.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── ProductDetails.jsx
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   └── NotFound.jsx
│   ├── services/
│   │   └── api.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
└── README.md
```

## 5. Como executar o projeto

Para executar a aplicação localmente, é necessário ter o Node.js e o Git instalados.

Primeiro, clone o repositório:

```bash
git clone https://github.com/Iagoethe/techstore.git
```

Entre na pasta:

```bash
cd techstore
```

Instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Para verificar o código com ESLint:

```bash
npm run lint
```

Após iniciar o servidor, acesse o endereço apresentado no terminal, normalmente:

`http://localhost:5173/`

## 6. API utilizada

Os dados dos produtos são obtidos por meio da Fake Store API:

https://fakestoreapi.com/

A API fornece informações como nome, descrição, preço, categoria, imagem e avaliação dos produtos.

## 7. Observações

A TechStore é um projeto acadêmico de demonstração. A finalização da compra é simulada e não realiza pagamentos reais, não processa transações financeiras e não envia pedidos para uma loja.

## 8. Autor

**Iago Gil Pimentel Marques**

Projeto desenvolvido para a atividade acadêmica de Projeto Final com Framework JavaScript.