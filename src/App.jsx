import "./App.css";
import BotaoAdd from "./components/BotaoAdd";
import Card from "./components/Card";
import { useState, useEffect } from "react";
import Formulario from "./components/Formulario";

function App() {
  const [produtos, setProdutos] = useState(() => {
    const salvos = localStorage.getItem("produtos");
    return salvos ? JSON.parse(salvos) : [];
  });

  function adicionarProduto(novoProduto) {
    setProdutos([...produtos, novoProduto]);
  }

  function excluirProduto(id) {
    setProdutos(produtos.filter((produto) => produto.id !== id));
  }

  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    localStorage.setItem("produtos", JSON.stringify(produtos), [produtos]);
  });
  return (
    <>
      <div>
        <div className="px-4 pt-4 sm:px-8 sm:pt-8">
          <BotaoAdd onClick={() => setAberto(true)} />
        </div>

        <div className="grid grid-cols-1 gap-6 p-4 sm:grid-cols-2 sm:p-8 lg:grid-cols-3 xl:grid-cols-4">
          {produtos.map((produto) => (
            <Card key={produto.id} produto={produto} onExcluir={excluirProduto} />
          ))}
        </div>
        {aberto && <Formulario onAdicionar={adicionarProduto} onFechar={() => setAberto(false)} />}
      </div>
    </>
  );
}

export default App;
