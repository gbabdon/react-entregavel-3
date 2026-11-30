import { useState } from "react";

// Parte 1 - contador simples
// Cada vez que o setContagem é chamado, o React renderiza o componente de novo
export default function Contador() {
  const [contagem, setContagem] = useState(0);

  console.log("Contador renderizou, valor:", contagem);

  return (
    <section className="bg-white rounded p-4 shadow">
      <h2 className="text-xl font-bold mb-3">Parte 1 - Contador</h2>
      <p className="mb-3">Valor: {contagem}</p>
      <div className="flex gap-2">
        <button
          onClick={() => setContagem(contagem - 1)}
          className="bg-gray-300 hover:bg-gray-400 px-3 py-1 rounded"
        >
          -1
        </button>
        <button
          onClick={() => setContagem(contagem + 1)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded"
        >
          +1
        </button>
        <button
          onClick={() => setContagem(0)}
          className="bg-gray-300 hover:bg-gray-400 px-3 py-1 rounded"
        >
          Zerar
        </button>
      </div>
    </section>
  );
}
