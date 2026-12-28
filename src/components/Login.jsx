import { useState } from "react";
import { supabase } from "../supabase";

const campo = "w-full rounded-xl border-[3px] border-black p-2";

export default function Login() {
  const [mensagem, setMensagem] = useState("");

  async function enviar(evento) {
    evento.preventDefault(); // não deixa a página recarregar
    const acao = evento.nativeEvent.submitter.value; // qual botão foi clicado
    const dados = new FormData(evento.target);
    const conta = { email: dados.get("email"), password: dados.get("senha") };

    setMensagem("Carregando...");

    if (acao === "criar") {
      const { error } = await supabase.auth.signUp({
        ...conta,
        options: { emailRedirectTo: window.location.origin }, // volta para o site onde a conta foi criada
      });
      setMensagem(error ? error.message : "Confira seu e-mail para confirmar a conta.");
    } else {
      const { error } = await supabase.auth.signInWithPassword(conta);
      setMensagem(error ? "Não deu para entrar. Confira o e-mail e a senha." : "");
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <form
        onSubmit={enviar}
        className="flex w-full max-w-md flex-col gap-4 rounded-2xl border-[3px] border-black bg-white p-6 shadow-[6px_6px_0_#000]"
      >
        <h1 className="text-4xl font-black">VITRINE</h1>

        <label>
          E-mail
          <input name="email" type="email" required className={campo} />
        </label>

        <label>
          Senha
          <input name="senha" type="password" minLength={6} required className={campo} />
        </label>

        <button
          type="submit"
          value="entrar"
          className="rounded-xl border-[3px] border-black bg-yellow-300 p-3 font-bold"
        >
          Entrar
        </button>
        <button type="submit" value="criar">
          Criar conta
        </button>

        <p>{mensagem}</p>
      </form>
    </main>
  );
}
