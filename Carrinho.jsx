import { useState } from "react";
import Checkout from "./Checkout";

const produtos = [
  { id: 1, nome: "Camiseta", preco: 49.9 },
  { id: 2, nome: "Caneca", preco: 25 },
  { id: 3, nome: "Mochila", preco: 129.9 },
  { id: 4, nome: "Boné", preco: 39.9 },
];

function formatar(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// Parte 2 - carrinho de compras
export default function Carrinho() {
  const [carrinho, setCarrinho] = useState([]);
  const [adicionado, setAdicionado] = useState(null); // id do produto que acabou de ser adicionado
  const [mensagem, setMensagem] = useState("");

  function adicionar(produto) {
    setCarrinho([...carrinho, produto]); // copia o array e coloca o item no final
    setMensagem("");

    // muda a cor do botão por 1 segundo
    setAdicionado(produto.id);
    setTimeout(() => setAdicionado(null), 1000);
  }

  function remover(indice) {
    // filter devolve um array novo sem o item removido
    setCarrinho(carrinho.filter((item, i) => i !== indice));
  }

  function finalizar(nome) {
    setCarrinho([]);
    setMensagem("Obrigado pela compra, " + nome + "!");
  }

  const total = carrinho.reduce((soma, item) => soma + item.preco, 0);

  return (
    <section className="bg-white rounded p-4 shadow">
      <h2 className="text-xl font-bold mb-3">Parte 2 - Carrinho de Compras</h2>

      <ul className="space-y-2 mb-6">
        {produtos.map((produto) => (
          <li key={produto.id} className="flex items-center justify-between border-b pb-2">
            <span>
              {produto.nome} - {formatar(produto.preco)}
            </span>
            <button
              onClick={() => adicionar(produto)}
              className={
                "px-3 py-1 rounded text-white " +
                (adicionado === produto.id
                  ? "bg-green-600"
                  : "bg-blue-600 hover:bg-blue-700")
              }
            >
              {adicionado === produto.id ? "Adicionado!" : "Adicionar"}
            </button>
          </li>
        ))}
      </ul>

      <h3 className="text-lg font-bold mb-2">Seu carrinho</h3>

      {mensagem && <p className="text-green-700 mb-3">{mensagem}</p>}

      {carrinho.length === 0 ? (
        <p className="text-gray-500">O carrinho está vazio.</p>
      ) : (
        <>
          <ul className="space-y-2 mb-3">
            {carrinho.map((item, indice) => (
              <li key={indice} className="flex items-center justify-between">
                <span>
                  {item.nome} - {formatar(item.preco)}
                </span>
                <button
                  onClick={() => remover(indice)}
                  className="text-red-600 hover:underline"
                >
                  Remover
                </button>
              </li>
            ))}
          </ul>

          <p className="font-bold mb-6">Total: {formatar(total)}</p>

          <Checkout onFinalizar={finalizar} />
        </>
      )}
    </section>
  );
}
