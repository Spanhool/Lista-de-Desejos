import { Plus } from "lucide-react";

export default function BotaoAdd({ onClick }) {
  return (
    <div>
      <button
        className="bg-red-600 shadow-[5px_5px_0_#000] text-white p-3 rounded-xl cursor-pointer px-10
        border-3 border-black w-full sm:w-auto flex gap-1"
        onClick={onClick}
      >
        <Plus color="#fff" />
        <p className="font-texto uppercase">Pôr na vitrine</p>
      </button>
    </div>
  );
}
