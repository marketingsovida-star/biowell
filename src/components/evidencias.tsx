import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, BookOpen, ChevronDown } from "lucide-react";
import { Citacao } from "@/components/citacao";
import { REFERENCIAS, WOMAC } from "@/data/ciencia";

const ESTUDOS = ["Colágeno tipo II", "Curcumina", "Ácido hialurônico"];

export function Evidencias() {
  const [tab, setTab] = useState(0);
  return <section id="evidencias" className="scroll-mt-16 border-t border-prof/10 px-5 py-10 sm:px-8 sm:py-12" aria-labelledby="t-evidencias">
    <div className="mx-auto max-w-[76rem]">
      <h2 id="t-evidencias" className="text-center text-balance text-3xl font-bold leading-tight tracking-tight sm:text-[2.6rem]">Ciência para entender <span className="text-vivo">cada ingrediente</span></h2>
      <p className="mx-auto mt-3 max-w-3xl text-center text-lg leading-relaxed text-suave">Explore os estudos, seus resultados e os fundamentos dos ativos da fórmula.</p>

      <div className="mt-6 overflow-hidden rounded-2xl border border-prof/15 bg-white">
        <div role="tablist" aria-label="Estudos por ingrediente" className="grid grid-cols-3 border-b border-prof/15 bg-gelo" onKeyDown={(e) => {
          let proximo = tab;
          if (e.key === "ArrowRight") proximo = (tab + 1) % ESTUDOS.length;
          else if (e.key === "ArrowLeft") proximo = (tab + ESTUDOS.length - 1) % ESTUDOS.length;
          else if (e.key === "Home") proximo = 0;
          else if (e.key === "End") proximo = ESTUDOS.length - 1;
          else return;
          e.preventDefault();
          setTab(proximo);
          e.currentTarget.querySelectorAll<HTMLButtonElement>("button")[proximo]?.focus();
        }}>
          {ESTUDOS.map((nome, i) => <button key={nome} id={`estudo-tab-${i}`} role="tab" aria-selected={tab === i} aria-controls={`estudo-painel-${i}`} tabIndex={tab === i ? 0 : -1} onClick={() => setTab(i)} className={`min-h-14 border-b-2 px-1 py-3 text-base font-semibold leading-tight transition-colors sm:px-5 sm:text-lg ${tab === i ? "border-vivo bg-white text-vivo" : "border-transparent text-suave hover:bg-white/70 hover:text-vivo"}`}>{nome}</button>)}
        </div>

        <div id="estudo-painel-0" role="tabpanel" aria-labelledby="estudo-tab-0" tabIndex={0} hidden={tab !== 0}>
          <div className="grid items-start gap-5 p-5 sm:p-6 lg:grid-cols-2 lg:gap-8">
            <div>
              <p className="font-semibold text-vivo">Ensaio clínico<Citacao fontes={[1]} /></p>
              <h3 className="mt-2 text-2xl font-bold leading-tight sm:text-[1.75rem]">Função articular em 180 dias</h3>
              <p className="mt-3 text-[17px] leading-relaxed text-suave">Estudo multicêntrico, randomizado e duplo-cego em osteoartrite de joelho (Kellgren–Lawrence 2 ou 3).</p>
              <p className="mt-3 rounded-lg bg-gelo px-4 py-2.5 text-base"><strong className="text-vivo">191 participantes</strong><span className="mx-2 text-prof/30">·</span>180 dias</p>
              <p className="mt-3 hidden text-base leading-relaxed text-suave lg:block">O WOMAC avalia dor, rigidez e função física. Valores mais negativos indicam maior redução do escore.</p>
            </div>
            <figure aria-labelledby="womac-titulo">
              <figcaption id="womac-titulo" className="text-lg font-bold">Redução do WOMAC total</figcaption>
              <ul className="mt-3 space-y-3" aria-label="Resultados em pontos do WOMAC aos 180 dias">
                {WOMAC.map(({ grupo, valor, destaque }) => <li key={grupo}>
                  <div className="mb-1 flex items-end justify-between gap-3 text-base"><span className={destaque ? "font-semibold" : "text-suave"}>{grupo}</span><strong className={`shrink-0 text-xl leading-6 tabular-nums ${destaque ? "text-vivo" : "text-prof"}`}>−{Math.abs(valor)}</strong></div>
                  <div className="h-2.5 rounded-full bg-prof/7" aria-hidden="true"><div className={`h-full rounded-full ${destaque ? "bg-vivo" : "bg-prof/35"}`} style={{ width: `${Math.abs(valor) / 600 * 100}%` }} /></div>
                </li>)}
              </ul>
              <p className="mt-3 text-base leading-snug text-suave">Variação média em 180 dias. Escala: 0 a 600 pontos de redução.</p>
              <div className="mt-3 grid grid-cols-2 gap-3 border-t border-prof/15 pt-2 text-base leading-snug"><p><strong className="text-vivo">p = 0,002</strong><br />UC-II vs. placebo</p><p><strong className="text-vivo">p = 0,04</strong><br />UC-II vs. glucosamina + condroitina</p></div>
            </figure>
          </div>
          <details className="group border-t border-prof/15">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 font-semibold text-vivo hover:bg-gelo sm:px-6 [&::-webkit-details-marker]:hidden">Doses, método e limites do estudo<ChevronDown className="size-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden /></summary>
            <div className="grid gap-4 px-5 pb-5 text-base leading-relaxed text-suave sm:px-6 lg:grid-cols-2 lg:gap-7">
              <p>O estudo utilizou 40 mg/dia do ingrediente UC-II, fornecendo 1,2 mg de colágeno tipo II não desnaturado. O comparador recebeu 1.500 mg de glucosamina e 1.200 mg de condroitina por dia. O Bem Movere declara 1,6 mg de colágeno tipo II não desnaturado por porção; isso não estabelece equivalência com a preparação estudada.</p>
              <div className="space-y-3"><p>O WOMAC avalia dor, rigidez e função física; valores mais negativos indicam maior redução do escore. Fonte do gráfico: Lugo et al., tabela 4, ANCOVA; 164 participantes aos 180 dias.</p><p>Em outra análise do artigo, o modelo de medidas repetidas, a diferença em relação à glucosamina + condroitina não foi significativa (p = 0,25). Os resultados não demonstram regeneração de cartilagem nem eficácia clínica da fórmula final.</p><p>Financiamento declarado: InterHealth Nutraceuticals, com vínculos dos autores informados no artigo.</p></div>
            </div>
          </details>
        </div>

        <div id="estudo-painel-1" role="tabpanel" aria-labelledby="estudo-tab-1" tabIndex={0} hidden={tab !== 1}>
          <div className="grid items-start gap-5 p-5 sm:p-6 lg:grid-cols-2 lg:gap-8">
            <div><p className="font-semibold text-vivo">Meta-análise · Curcumina</p><h3 className="mt-2 text-2xl font-bold leading-tight sm:text-[1.75rem]">Dor e função articular<Citacao fontes={[4]} /></h3><p className="mt-4 text-[17px] leading-relaxed text-suave">A análise encontrou melhora de dor e função em relação ao placebo em pessoas com osteoartrite. Não mostrou superioridade em relação aos tratamentos ativos comparados.</p></div>
            <div className="rounded-xl bg-gelo p-5"><p className="text-3xl font-bold text-vivo">12 estudos <span className="text-base font-normal text-prof">analisados</span></p><h4 className="mt-4 font-semibold">Como interpretar</h4><p className="mt-2 text-base leading-relaxed text-suave">As doses, formulações e resultados variaram entre os estudos. Não é possível atribuir o mesmo efeito aos 130 mg de curcumina do Bem Movere apenas pela presença do ingrediente.</p></div>
          </div>
        </div>

        <div id="estudo-painel-2" role="tabpanel" aria-labelledby="estudo-tab-2" tabIndex={0} hidden={tab !== 2}>
          <div className="grid items-start gap-5 p-5 sm:p-6 lg:grid-cols-2 lg:gap-8">
            <div><p className="font-semibold text-vivo">Revisão sistemática · Ácido hialurônico</p><h3 className="mt-2 text-2xl font-bold leading-tight sm:text-[1.75rem]">Um componente do líquido sinovial<Citacao fontes={[3]} /></h3><p className="mt-4 text-[17px] leading-relaxed text-suave">Presente naturalmente no líquido das articulações, o ácido hialurônico também é estudado por via oral. A revisão reúne pesquisas com doses entre 30 e 300 mg ao dia.</p></div>
            <div className="rounded-xl bg-gelo p-5"><p className="text-3xl font-bold text-vivo">50 mg <span className="text-base font-normal text-prof">por porção do Bem Movere</span></p><h4 className="mt-4 font-semibold">Como interpretar</h4><p className="mt-2 text-base leading-relaxed text-suave">Estar na faixa estudada não comprova equivalência entre preparações, nem permite transferir os resultados dos estudos para a fórmula.</p></div>
          </div>
        </div>
        <p className="border-t border-prof/15 bg-gelo px-5 py-3 text-base leading-relaxed text-suave sm:px-6">Estudos de ingredientes e preparações específicas; não são ensaios clínicos do Bem Movere.</p>
      </div>

      <Referencias />

      <details className="campo-azul group mt-4 overflow-hidden rounded-2xl text-white">
        <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-5 px-5 py-4 sm:px-6 [&::-webkit-details-marker]:hidden"><span className="text-lg font-semibold">Como funciona a tolerância oral do colágeno?</span><ChevronDown className="size-5 shrink-0 text-ciano transition-transform group-open:rotate-180" aria-hidden /></summary>
        <div className="px-5 pb-6 sm:px-6">
          <p className="max-w-4xl text-base leading-relaxed text-white/90">Mecanismo proposto: a forma não desnaturada preserva regiões da proteína chamadas epítopos, que podem interagir com o sistema imune intestinal.<a href="#ref-2" onClick={() => { const d = document.getElementById('ref-2')?.closest('details'); if (d) d.open = true; }} className="ml-2 inline-flex min-h-7 min-w-7 items-center justify-center rounded border border-ciano/50 text-base font-semibold text-ciano hover:bg-white/10" aria-label="Referência 2: Gupta e Maffulli">2</a></p>
          <ol className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Estrutura preservada", "Epítopos do colágeno tipo II são mantidos na forma não desnaturada."],
              ["Reconhecimento intestinal", "O antígeno pode ser captado nas placas de Peyer, estruturas de defesa do intestino."],
              ["Células reguladoras", "O processo pode favorecer células T reguladoras específicas para o colágeno tipo II."],
              ["Modulação da resposta", "Essas células participariam da regulação da resposta inflamatória articular."],
            ].map(([t, d], i) => <li key={t} className="border-t border-white/25 pt-3"><h4 className="font-semibold"><span className="mr-2 text-ciano">0{i + 1}</span>{t}</h4><p className="mt-2 text-base leading-relaxed text-white/85">{d}</p></li>)}
          </ol>
          <p className="mt-5 border-t border-white/20 pt-3 text-base leading-relaxed text-white/80">Um mecanismo biológico não comprova, por si só, benefício clínico da fórmula.</p>
        </div>
      </details>
    </div>
  </section>;
}

function Referencias() {
  const bibliografia = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const revelar = () => {
      if (!/^#ref-\d+$/.test(window.location.hash)) return;
      const alvo = document.getElementById(window.location.hash.slice(1));
      if (alvo && bibliografia.current?.contains(alvo)) {
        bibliografia.current.open = true;
        requestAnimationFrame(() => alvo.scrollIntoView({ block: "start" }));
      }
    };
    revelar();
    window.addEventListener("hashchange", revelar);
    return () => window.removeEventListener("hashchange", revelar);
  }, []);
  return <section id="referencias" className="mt-4 scroll-mt-16" aria-labelledby="t-referencias">
    <details ref={bibliografia} className="group overflow-hidden rounded-2xl border border-prof/15 bg-white">
      <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 sm:px-6 [&::-webkit-details-marker]:hidden"><div className="flex items-center gap-3"><BookOpen className="size-5 shrink-0 text-vivo" aria-hidden /><h3 id="t-referencias" className="text-lg font-semibold leading-tight">Referências científicas e regulatórias</h3></div><span className="flex shrink-0 items-center gap-3 text-vivo"><span className="hidden text-base sm:inline">8 fontes</span><ChevronDown className="size-5 transition-transform group-open:rotate-180" aria-hidden /></span></summary>
      <div className="border-t border-prof/15 px-5 pb-5 sm:px-6 sm:pb-6">
        <p className="pt-5 text-base leading-relaxed text-suave">Os títulos descrevem o tema das publicações; os links levam às fontes originais.</p>
        <ol className="mt-3 grid gap-x-8 md:grid-cols-2">
          {REFERENCIAS.map((r) => <li key={r.id} id={`ref-${r.id}`} className="scroll-mt-24 border-t border-prof/15 py-4 target:bg-bruma/60">
            <div className="flex gap-3"><span className="pt-0.5 text-lg font-bold tabular-nums text-vivo" aria-hidden="true">{r.id.toString().padStart(2, "0")}</span><div className="min-w-0"><p className="text-[17px] font-semibold leading-snug">{r.titulo}</p><p className="mt-2 text-base leading-relaxed text-suave">{r.autores} · {r.publicacao}</p><a href={r.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-9 items-center gap-1.5 text-base font-semibold text-vivo underline underline-offset-4">Consultar fonte <ArrowUpRight className="size-4" aria-hidden /><span className="sr-only"> {r.id}, abre em nova aba</span></a></div></div>
          </li>)}
        </ol>
        <p className="border-t border-prof/15 pt-4 text-base leading-relaxed text-suave">Documentos regulatórios descrevem requisitos e condições de uso; não equivalem a ensaios de eficácia da fórmula final. A interação da vitamina K2 com anticoagulantes está na referência 5.</p>
      </div>
    </details>
  </section>;
}
