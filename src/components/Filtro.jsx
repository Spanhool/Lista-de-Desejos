import { LayoutGrid } from "lucide-react";
import { categorias } from "../categorias";

const abas = [{ nome: "Todas", Icone: LayoutGrid, cor: "bg-white" }, ...categorias];

export default function Filtro({ produtos, filtro, onFiltrar }) {
  return (
    <nav className="flex items-end gap-2 overflow-x-auto border-b-2 border-black px-4 sm:px-8 bg-white">
      {abas.map(({ nome, Icone, cor }) => {
        const ativa = filtro === nome;
        const quantidade =
          nome === "Todas"
            ? produtos.length
            : produtos.filter((produto) => produto.categoria === nome).length;

        return (
          <button
            key={nome}
            onClick={() => onFiltrar(nome)}
            className={`flex shrink-0 cursor-pointer items-center gap-3 rounded-t-xl border-2 border-b-0 border-black px-3 pt-2 text-left font-texto ${
              ativa ? "bg-black pb-4 text-white" : "bg-white pb-2 text-black"
            }`}
          >
            <span className={`rounded-lg border-2 border-black p-1.5 text-black ${cor}`}>
              <Icone size={18} />
            </span>
            <span className="pr-4">
              <span className="block text-sm font-bold">{nome}</span>
              <span className="block text-xs">
                {quantidade} {quantidade === 1 ? "item" : "itens"}
              </span>
            </span>
          </button>
        );
      })}
    </nav>
  );
}
