import React, { useState } from 'react';
import PizzaCard from './componentes/PizzaCard';
import './App.css'; 

function App() {
  // Array de dados - facilita adicionar novas pizzas no futuro
  const cardapio = [
    {
      id: 1,
      nome: "Calabresa Clássica",
      ingredientes: "Massa fina, molho de tomate, muita calabresa e cebola fatiada.",
      preco: 45.00,
      imagem: "https://via.placeholder.com/400x300?text=Calabresa+Cl%C3%A1ssica"
    },
    {
      id: 2,
      nome: "Margherita Especial",
      ingredientes: "Mussarela fresca, tomate, manjericão e um fio de azeite.",
      preco: 50.00,
      imagem: "https://via.placeholder.com/400x300?text=Margherita+Especial"
    },
    {
      id: 3,
      nome: "Frango com Catupiry",
      ingredientes: "Frango desfiado temperado coberto com autêntico Catupiry.",
      preco: 55.00,
      imagem: "https://via.placeholder.com/400x300?text=Frango+com+Catupiry"
    }
  ];

  // Estado opcional para simular um carrinho ou um aviso na tela
  const [pedidoAtual, setPedidoAtual] = useState('');

  // Função disparada ao clicar no botão do componente filho
  const lidarComPedido = (nomePizza) => {
    setPedidoAtual(nomePizza);
    alert(`Você pediu: ${nomePizza}`);
  }

  return (
    <div>
      {/* CABEÇALHO */}
      <header className="cabecalho-principal">
        <div className="logo">
          <img src="imagens/Logo.png" alt="Logotipo da Pizzaria Fatec" />
        </div>
        <nav className="menu">
          <ul>
            <li><a href="#inicio">Início</a></li>
            <li><a href="#cardapio">Cardápio</a></li>
            <li><a href="#contato">Contato</a></li>
          </ul>
        </nav>
      </header>

      {/* CONTEÚDO PRINCIPAL */}
      <main className="conteudo-principal">
        <h1 className="titulo-pagina">Nosso Cardápio</h1>
        
        {pedidoAtual && (
          <p style={{ textAlign: 'center', color: 'green', marginBottom: '20px', fontWeight: 'bold' }}>
            Último item clicado: {pedidoAtual}
          </p>
        )}

        {/* CONTAINER EM GRID */}
        <div className="grade-de-pizzas">
          {cardapio.map((pizza) => (
            <PizzaCard 
              key={pizza.id}
              nome={pizza.nome}
              ingredientes={pizza.ingredientes}
              preco={pizza.preco}
              imagem={pizza.imagem}
              onPedir={lidarComPedido}
            />
          ))}
        </div>
      </main>

      {/* RODAPÉ */}
      <footer className="rodape-principal">
        <p>&copy; 2026 Pizzaria Fatec Pompéia. Todos os direitos reservados.</p>
        <p>Desenvolvido pelos alunos de Sistemas Inteligentes.</p>
      </footer>
    </div>
  );
}

export default App;