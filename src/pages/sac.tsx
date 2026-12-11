import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Check, Paperclip, X } from "lucide-react";
import { Footer, Header } from "@/components/ui";
import { campoSac, enviarChamadoSac } from "@/lib/sac-central";
import { useHead } from "@/lib/head";

const MOTIVOS = ["Meu pedido não chegou", "Meu pedido veio com erro", "Quero trocar ou devolver", "Dúvida sobre o produto", "Outro assunto"];
const CANAIS = ["E-mail", "WhatsApp", "Ligação telefônica"];
const MAX_ARQUIVOS = 5;
const MAX_TAMANHO = 10 * 1024 * 1024;

const campo = "w-full rounded-lg border border-vivo/30 bg-tinta px-3.5 py-2.5 outline-none transition placeholder:text-suave/60 focus:border-vivo focus:ring-2 focus:ring-vivo/25";
const rotulo = "mb-1 block text-[15px] font-semibold";

const mascaraCpf = (v: string) =>
  v.replace(/\D/g, "").slice(0, 11).replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d{1,2})$/, "$1-$2");
const mascaraFone = (v: string) => {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d;
  const meio = d.length > 10 ? 7 : 6;
  return `(${d.slice(0, 2)}) ${d.slice(2, meio)}${d.length > meio ? `-${d.slice(meio)}` : ""}`;
};

export function SacPage() {
  useHead({ title: "Atendimento | Biowell", description: "Abra um chamado com o atendimento da Biowell: pedidos, entrega, trocas e dúvidas sobre os produtos.", path: "/sac" });
  const [cpf, setCpf] = useState("");
  const [fone, setFone] = useState("");
  const [arquivos, setArquivos] = useState<File[]>([]);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState("");
  const [feito, setFeito] = useState(false);

  const anexar = (lista: FileList | null) => {
    const novos = Array.from(lista ?? []);
    if (novos.some((f) => f.size > MAX_TAMANHO)) return setErro("Cada arquivo pode ter no máximo 10 MB.");
    if (arquivos.length + novos.length > MAX_ARQUIVOS) return setErro(`Você pode anexar até ${MAX_ARQUIVOS} arquivos.`);
    setErro("");
    setArquivos([...arquivos, ...novos]);
  };

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setErro("");
    setEnviando(true);
    try {
      await enviarChamadoSac("biowell", {
        email: campoSac(form, "email"),
        motivo: campoSac(form, "motivo"),
        nome: campoSac(form, "nome"),
        cpf: campoSac(form, "cpf"),
        telefone: campoSac(form, "telefone"),
        assunto: campoSac(form, "assunto"),
        descricao: campoSac(form, "descricao"),
        retorno: campoSac(form, "retorno"),
      }, arquivos);
      setFeito(true);
    } catch (err) {
      setErro(err instanceof Error ? err.message : "Não foi possível enviar seu chamado.");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="flex min-h-svh flex-col">
      <Header />
      <main className="campo-claro flex-1 px-5 py-12 sm:px-8">
        <div className="mx-auto max-w-3xl">
          <p className="text-center"><span className="eyebrow">Atendimento</span></p>
          <h1 className="mt-3 text-center">Como podemos <span className="text-ciano">te ajudar?</span></h1>
          <p className="mx-auto mt-3 max-w-lg text-center text-lg text-suave">Abra um chamado pelo formulário. Nosso time responde pelo canal que você escolher.</p>

          {feito ? (
            <div role="status" className="joia mt-8 rounded-2xl p-8 text-center">
              <span className="mx-auto grid size-12 place-items-center rounded-full bg-vivo text-tinta"><Check /></span>
              <h3 className="mt-4 font-serif text-3xl font-semibold">Chamado enviado</h3>
              <p className="mx-auto mt-2 max-w-sm text-suave">Recebemos sua mensagem e vamos responder pelo canal escolhido.</p>
              <Link to="/" className="brilho cta mt-6 inline-flex h-12 items-center rounded-md px-7 font-bold">Voltar ao site</Link>
            </div>
          ) : (
            <form onSubmit={enviar} className="joia mt-8 grid gap-4 rounded-2xl p-6 sm:grid-cols-2 sm:p-9">
              <label><span className={rotulo}>E-mail *</span><input name="email" type="email" required autoComplete="email" placeholder="seu@email.com" className={campo} /></label>
              <label><span className={rotulo}>Motivo do contato *</span>
                <select name="motivo" required defaultValue="" className={campo}><option value="" disabled>Selecione um motivo</option>{MOTIVOS.map((m) => <option key={m}>{m}</option>)}</select>
              </label>
              <label><span className={rotulo}>Nome completo *</span><input name="nome" required autoComplete="name" placeholder="Como consta no pedido" className={campo} /></label>
              <label><span className={rotulo}>CPF</span><input name="cpf" inputMode="numeric" value={cpf} onChange={(e) => setCpf(mascaraCpf(e.target.value))} placeholder="000.000.000-00" className={campo} /></label>
              <label><span className={rotulo}>Telefone</span><input name="telefone" type="tel" autoComplete="tel" value={fone} onChange={(e) => setFone(mascaraFone(e.target.value))} placeholder="(00) 00000-0000" className={campo} /></label>
              <label><span className={rotulo}>Assunto *</span><input name="assunto" required placeholder="Resuma o motivo do contato" className={campo} /></label>
              <label className="sm:col-span-2"><span className={rotulo}>Descrição *</span><textarea name="descricao" required minLength={5} rows={4} placeholder="Conte com detalhes o que aconteceu." className={campo} /></label>
              <fieldset className="sm:col-span-2">
                <legend className={rotulo}>Como prefere receber o retorno *</legend>
                <div className="grid gap-2 sm:grid-cols-3">
                  {CANAIS.map((c, i) => (
                    <label key={c} className="cursor-pointer rounded-lg border border-vivo/30 px-4 py-2.5 text-center font-semibold transition-colors hover:border-vivo has-checked:border-vivo has-checked:bg-vivo has-checked:text-tinta has-focus-visible:ring-2 has-focus-visible:ring-vivo has-focus-visible:ring-offset-2">
                      <input type="radio" name="retorno" value={c} defaultChecked={i === 0} className="sr-only" />{c}
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="sm:col-span-2">
                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-vivo/45 px-4 py-3 text-center transition-colors hover:border-vivo has-focus-visible:border-vivo">
                  <Paperclip className="size-4 shrink-0" aria-hidden /> Anexar arquivos (até 5, 10 MB cada)
                  <input type="file" multiple accept="image/*,.pdf" className="sr-only" onChange={(e) => { anexar(e.target.files); e.target.value = ""; }} />
                </label>
                {arquivos.map((f, i) => (
                  <p key={i} className="mt-2 flex items-center justify-between gap-3 rounded-lg bg-bruma px-3 py-1.5 text-[15px]">
                    <span className="truncate">{f.name}</span>
                    <button type="button" aria-label={`Remover ${f.name}`} onClick={() => setArquivos(arquivos.filter((_, j) => j !== i))}><X className="size-4" /></button>
                  </p>
                ))}
              </div>
              {erro && <p role="alert" className="rounded-lg bg-[#fdecea] px-4 py-3 text-[#8f1d14] sm:col-span-2">{erro}</p>}
              <button disabled={enviando} className="brilho cta h-14 rounded-md text-lg font-bold disabled:opacity-60 sm:col-span-2">{enviando ? "Enviando..." : "Abrir chamado"}</button>
            </form>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
