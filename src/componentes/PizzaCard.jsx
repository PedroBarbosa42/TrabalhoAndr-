import React from 'react';

// Componente funcional que renderiza cada pizza individualmente
function PizzaCard({ imagem, nome, ingredientes, preco, onPedir }) {
  return (
    <article className="cartao-pizza">
      <img src={imagem} alt={`Foto da Pizza de ${nome}`} />
      <h2 className="sabor-nome">{nome}</h2>
      <p className="sabor-ingredientes">{ingredientes}</p>
      <p className="sabor-preco">R$ {preco.toFixed(2).replace('.', ',')}</p>
      <button type="button" onClick={() => onPedir?.(nome)} className="botao-pedir" style={{ border: 'none', cursor: 'pointer' }}>
        Pedir Agora
      </button>
    </article>
  );
}

export default PizzaCard;