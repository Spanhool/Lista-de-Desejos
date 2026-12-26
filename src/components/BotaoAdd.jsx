export default function BotaoAdd({ onClick }) {
  return (
    <div>
      <button
        className="bg-blue-600 shadow-[5px_5px_0_#000] text-white p-3 rounded-xl cursor-pointer px-10
        border-3 border-black w-full sm:w-auto"
        onClick={onClick}
      >
        <p className="font-texto uppercase">Adicionar</p>
      </button>
    </div>
  );
}
