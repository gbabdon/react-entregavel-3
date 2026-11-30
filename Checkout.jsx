import { useState } from "react";

// Parte 3 - formulário de checkout com validação do nome
export default function Checkout({ onFinalizar }) {
  const [nome, setNome] = useState("");
  const [erro, setErro] = useState("");

  function enviar(e) {
    e.preventDefault(); // não deixa a página recarregar

    if (nome.trim() === "") {
      setErro("Por favor, preencha o nome.");
      return;
    }

    setErro("");
    onFinalizar(nome);
    setNome("");
  }

  return (
    <form onSubmit={enviar}>
      <h3 className="text-lg font-bold mb-2">Checkout</h3>

      <label htmlFor="nome" className="block mb-1">
        Nome
      </label>
      <input
        id="nome"
        type="text"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        className={
          "w-full border rounded px-3 py-2 " +
          (erro ? "border-red-500" : "border-gray-300")
        }
      />
      {erro && <p className="text-red-500 text-sm mt-1">{erro}</p>}

      <button
        type="submit"
        className="mt-3 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
      >
        Finalizar compra
      </button>
    </form>
  );
}
