import { useState } from "react";
import { Link } from "react-router-dom";
import { Headset, HeartPulse, Leaf, Menu, Plus, ShieldCheck, X, type LucideIcon } from "lucide-react";
import { FAQ, WHATSAPP, asset } from "@/data/produtos";

const NAV = [
  ["/#produto", "O produto"],
  ["/#beneficios", "Benefícios"],
  ["/#duvidas", "Dúvidas"],
] as const;

/** Na home fica escondido enquanto o banner está na tela (padrão Duet / Viva One). */
export function Header({ home = false, visivel = true }: { home?: boolean; visivel?: boolean }) {
  const [aberto, setAberto] = useState(false);
  return (
    <header
      className={`${home ? "fixed" : "sticky"} inset-x-0 top-0 z-50 border-b border-ciano/25 bg-tinta/90 text-white backdrop-blur-md transition-transform duration-300 ${visivel ? "" : "pointer-events-none -translate-y-full"}`}
      inert={!visivel}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 md:h-[60px]">
        <Link to="/" aria-label="Biowell, início"><span className="flex items-center gap-2.5"><img src={asset("/brand/simbolo.svg")} alt="" className="h-8 w-auto md:h-9" /><img src={asset("/brand/nome.svg")} alt="Biowell" className="h-3.5 w-auto md:h-4" /></span></Link>
        <nav className="hidden items-center gap-9 lg:flex">
          {NAV.map(([to, t]) => <Link key={to} to={to} className="text-[13px] font-semibold uppercase tracking-[.2em] transition-colors hover:text-ciano">{t}</Link>)}
        </nav>
        <Link to="/#comprar" className="brilho cta hidden rounded-full px-6 py-2 text-[15px] font-bold lg:block">Comprar</Link>
        <button className="-mr-2 p-2 lg:hidden" aria-label={aberto ? "Fechar menu" : "Abrir menu"} aria-expanded={aberto} onClick={() => setAberto(!aberto)}>
          {aberto ? <X /> : <Menu />}
        </button>
      </div>
      {aberto && (
        <nav className="flex flex-col border-t border-white/10 px-5 py-2 lg:hidden">
          {[...NAV, ["/#comprar", "Comprar"] as const].map(([to, t]) => (
            <Link key={to} to={to} onClick={() => setAberto(false)} className="border-b border-white/10 py-3 font-semibold">{t}</Link>
          ))}
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="py-3 font-semibold">Atendimento</a>
        </nav>
      )}
    </header>
  );
}

const BENEFICIOS: [LucideIcon, string][] = [
  [Headset, "Compra segura com suporte rápido"],
  [ShieldCheck, "7 dias de garantia"],
  [HeartPulse, "Cuidado com ossos e articulações"],
  [Leaf, "Ingredientes selecionados"],
];

export function Faixa({ className = "" }: { className?: string }) {
  return (
    <div className={`campo-azul relative z-10 overflow-hidden border-y border-ciano/30 text-white ${className}`} aria-label="Benefícios da Biowell">
      <div className="faixa flex w-max">
        {[0, 1, 2, 3].map((n) => (
          <div key={n} className="flex shrink-0" aria-hidden={n > 0 || undefined}>
            {BENEFICIOS.map(([Icon, t]) => (
              <div key={t} className="flex items-center gap-2.5 px-8 sm:px-12"><Icon className="size-5 stroke-[1.5] text-ciano" aria-hidden /><span className="whitespace-nowrap text-xs uppercase tracking-[.2em] sm:text-[13px]">{t}</span></div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Faq() {
  const [aberta, setAberta] = useState(0);
  return (
    <section id="duvidas" className="scroll-mt-14 bg-gelo py-12 sm:py-14">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <p className="text-center"><span className="eyebrow">Dúvidas</span></p>
        <h2 className="mb-7 mt-3 text-center">Perguntas <span className="text-vivo">frequentes</span></h2>
        <div className="space-y-2">
          {FAQ.map(([q, a], i) => {
            const on = aberta === i;
            return (
              <div key={q} className={`overflow-hidden rounded-lg border ${on ? "border-vivo/60 bg-painel" : "border-vivo/20 bg-painel/60"}`}>
                <button aria-expanded={on} onClick={() => setAberta(on ? -1 : i)} className={`flex min-h-13 w-full items-center justify-between gap-6 px-5 py-3 text-left font-serif text-xl font-semibold leading-tight sm:px-6 ${on ? "text-vivo" : ""}`}>
                  {q}
                  <span className={`grid size-7 shrink-0 place-items-center rounded-full border transition-transform duration-300 ${on ? "rotate-45 border-vivo bg-vivo text-tinta" : "border-vivo/50 text-vivo"}`}><Plus className="size-4" /></span>
                </button>
                <div className="grid transition-[grid-template-rows] duration-500" style={{ gridTemplateRows: on ? "1fr" : "0fr" }}>
                  <div className="min-h-0 overflow-hidden" inert={!on}><p className="px-5 pb-4 pr-14 text-suave sm:px-6 sm:pr-16">{a}</p></div>
                </div>
              </div>
            );
          })}
        </div>
        <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="mx-auto mt-5 flex min-h-11 w-full items-center justify-center gap-2 rounded-md border border-vivo/50 px-5 py-2 font-semibold text-ciano transition-colors hover:border-vivo hover:text-vivo sm:w-fit"><Headset className="size-4.5 shrink-0" aria-hidden /> Ainda tem dúvidas? Fale com a nossa equipe no WhatsApp</a>
      </div>
    </section>
  );
}

export function Footer() {
  const a = "underline underline-offset-2 hover:text-white";
  return (
    <footer className="campo-azul border-t border-ciano/30 text-white">
      <div className="mx-auto max-w-6xl px-5 pb-5 pt-6 sm:px-8 sm:pt-7">
        <div className="flex flex-col items-center text-center">
          <Link to="/" aria-label="Biowell, início"><img src={asset("/brand/logo-metalica.webp")} alt="Biowell" width={900} height={770} className="h-24 w-auto sm:h-28" /></Link>
          <p className="mt-2 text-xs font-semibold uppercase leading-relaxed text-white/90">Não exceder a recomendação diária de consumo indicada na embalagem. Este produto não é um medicamento.</p>
          <p className="mt-2 text-xs leading-relaxed text-white/70">Comercializado por Sovida Ltda · CNPJ 03.002.672/0005-58 · Rua Caju, 22, Petrópolis, Porto Alegre/RS · <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-ciano">SAC: WhatsApp (51) 9 9726-4646</a></p>
        </div>
        <div className="mt-5 flex flex-col items-center justify-between gap-2 border-t border-white/20 pt-4 text-center text-xs text-white/80 sm:flex-row">
          <p>© {new Date().getFullYear()} Biowell. Todos os direitos reservados.</p>
          <p>
            Desenvolvido por <a className={a} href="https://www.instagram.com/thiagorocha.oficial" target="_blank" rel="noreferrer">Thiago Rocha</a> · Produzido por <a className={a} href="https://www.instagram.com/sovida.life/" target="_blank" rel="noreferrer">Sóvida</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
