import Contador from "./Contador";
import Carrinho from "./Carrinho";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-2xl mx-auto space-y-8">
        <Contador />
        <Carrinho />
      </div>
    </div>
  );
}
