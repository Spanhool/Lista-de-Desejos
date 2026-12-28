import { categorias } from "../categorias";
const campo = "w-full rounded-xl border-[3px] border-black p-2";

export default function Formulario({ onAdicionar, onFechar }) {
  function enviar(evento) {
    evento.preventDefault();
    const dados = new FormData(evento.target);

    onAdicionar({
      nome: dados.get("nome"),
      preco: Number(dados.get("preco")),
      categoria: dados.get("categoria"),
      link: dados.get("link"),
      imagem: dados.get("imagem"),
      preencher: dados.get("preencher") === "on",
    });

    onFechar();
  }
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 p-4">
      <form
        onSubmit={enviar}
        className="flex w-full max-w-md flex-col gap-4 rounded-2xl border-[3px] border-black bg-white p-6
        shadow-[5px_5px_0_#000] max-h-full overflow-y-auto"
      >
        <h2 className="text-3xl font-black">Novo produto</h2>

        <label>
          Nome
          <input name="nome" required className={campo} />
        </label>

        <label>
          Preço
          <input name="preco" type="number" step="0.01" min="0" required className={campo} />
        </label>

        <label>
          Imagem
          <input name="imagem" placeholder="/fotos/tenis.png" required className={campo} />
        </label>

        <label htmlFor="" className="flex items-center gap-1">
          <input type="checkbox" name="preencher" className="h-5 w-5" />
          Preencher o card com a foto
        </label>

        <label>
          Categoria
          <select name="categoria" required defaultValue="" className={campo}>
            <option value="" disabled>
              Escolha uma categoria
            </option>
            {categorias.map(({ nome }) => (
              <option key={nome} value={nome}>
                {nome}
              </option>
            ))}
          </select>
        </label>

        <label>
          Link
          <input
            name="link"
            placeholder="https://www.loja.com/produto"
            required
            className={campo}
            type="url"
          />
        </label>

        <button
          type="submit"
          className="rounded-xl border-[3px] border-black bg-yellow-300 p-3 font-bold"
        >
          Adicionar
        </button>
        <button type="button" onClick={onFechar}>
          Cancelar
        </button>
      </form>
    </div>
  );
}
