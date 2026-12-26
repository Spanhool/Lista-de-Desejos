export default function Card({ produto, onExcluir }) {
  return (
    <div
      className="w-full sm:w-64 overflow-hidden rounded-2xl border-[3px] border-black
    bg-white shadow-[5px_5px_0_#000] flex flex-col"
    >
      <div
        className={`h-52 sm:h-40 w-full bg-white overflow-hidden shrink-0 ${produto.preencher ? "" : "p-2"}`}
      >
        <img
          src={produto.imagem}
          alt={produto.nome}
          className={`h-full w-full object-contain ${produto.preencher ? "object-cover" : "object-contain"}`}
        />
      </div>

      <hr className="border-2 border-black" />

      <h2 className="font-texto font-semibold ml-4 mt-4 mb-1">{produto.nome}</h2>
      <p className="font-preco font-black text-3xl ml-4 mb-1">
        {" "}
        {produto.preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
      </p>

      <div className="flex items-center justify-between mt-auto p-4">
        <a href={produto.link} target="_blank" className="font-texto">
          Ver na loja
        </a>
        <button
          onClick={() => onExcluir(produto.id)}
          className="cursor-pointer rounded-lg border-2 border-black bg-red-400 px-3 py-1 font-texto font-bold"
        >
          Excluir
        </button>
      </div>
    </div>
  );
}
