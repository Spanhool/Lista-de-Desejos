import "./App.css";
import BotaoAdd from "./components/BotaoAdd";
import Card from "./components/Card";
import Formulario from "./components/Formulario";
import Filtro from "./components/Filtro";
import { useState, useEffect } from "react";
import { supabase } from "./supabase";
import Login from "./components/Login";

function App() {
  const [produtos, setProdutos] = useState(() => {
    const salvos = localStorage.getItem("produtos");
    return salvos ? JSON.parse(salvos) : [];
  });

  const [sessao, setSessao] = useState(undefined);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_evento, atual) => setSessao(atual));
    return () => data.subscription.unsubscribe();
  }, []);

  function adicionarProduto(novoProduto) {
    setProdutos([...produtos, novoProduto]);
  }

  function excluirProduto(id) {
    setProdutos(produtos.filter((produto) => produto.id !== id));
  }

  const [aberto, setAberto] = useState(false);

  const total = produtos.reduce((soma, produto) => soma + produto.preco, 0);

  const [filtro, setFiltro] = useState("Todas");
  const produtosFiltrados =
    filtro === "Todas" ? produtos : produtos.filter((produto) => produto.categoria === filtro);
  useEffect(() => {
    localStorage.setItem("produtos", JSON.stringify(produtos), [produtos]);
  });

  if (sessao === undefined) return null;
  if (!sessao) return <Login />;

  return (
    <>
      <div>
        <header className="flex items-center justify-between gap-4 px-4 pt-4 sm:px-8 sm:pt-8 bg-white">
          <h1 className="text-4xl sm:text-5xl font-preco uppercase border-b-4">Vitrine</h1>
          <BotaoAdd onClick={() => setAberto(true)} />
        </header>

        <section className="border-black px-4 py-6 sm:px-8 bg-white">
          <p className="text-6xl font-black font-preco sm:text-8xl">
            <span className="text-2xl font-black font-preco sm:text-5xl align-super mr-5">R$</span>
            {total.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </section>

        <Filtro produtos={produtos} filtro={filtro} onFiltrar={setFiltro} />

        <div className="grid grid-cols-1 gap-8 p-4 sm:grid-cols-2 sm:p-8 lg:grid-cols-3 xl:grid-cols-4">
          {produtosFiltrados.map((produto) => (
            <Card key={produto.id} produto={produto} onExcluir={excluirProduto} />
          ))}
        </div>
        {aberto && <Formulario onAdicionar={adicionarProduto} onFechar={() => setAberto(false)} />}
      </div>
    </>
  );
}

export default App;
