import { useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Activity, Atom, Bone, ChevronLeft, ChevronRight, Citrus, Droplets, Layers, Leaf, SunMedium, type LucideIcon } from "lucide-react";
import { Embalagem } from "@/components/embalagem";
import { Reveal } from "@/components/reveal";
import { PRODUTO } from "@/data/produtos";
import { Citacao } from "@/components/citacao";

type Ativo = [LucideIcon, string, string, string, number[]];

const ATIVOS: Ativo[] = [
  [Layers, "Colágeno tipo II", "Forma não desnaturada, estudada por seu mecanismo proposto de tolerância oral.", "1,6 mg", [1, 2]],
  [Droplets, "Ácido hialurônico", "Componente natural do líquido sinovial, estudado também por suplementação oral.", "50 mg", [3]],
  [Activity, "MSM", "Metilsulfonilmetano: fonte de enxofre orgânico, presente na composição do Bem Movere.", "100 mg", []],
  [Leaf, "Curcumina", "Composto da Curcuma longa investigado em estudos de dor e função articular.", "130 mg", [4]],
  [Bone, "Vitamina K2", "Na forma MK-7. A vitamina K auxilia na manutenção dos ossos.", "120 µg · 100% VD", [6]],
  [SunMedium, "Vitamina D3", "Auxilia na absorção de cálcio e fósforo e no funcionamento muscular.", "2.000 UI · 50 µg", [6]],
  [Atom, "Magnésio", "Auxilia na formação de ossos e dentes e no funcionamento muscular.", "63 mg · 15% VD", [6]],
  [Citrus, "Vitamina C", "Auxilia na formação do colágeno, proteína da matriz de tecidos como ossos e cartilagem.", "100 mg · 100% VD", [6]],
];

/** Apresentação do produto: texto, embalagem e carrossel de ativos (estrutura da Viva One / Duet). */
export function ProdutoAtivos({ rotulo, titulo, descricao }: { rotulo: string; titulo: ReactNode; descricao: string }) {
  const trilho = useRef<HTMLUListElement>(null);
  const [fim, setFim] = useState<"ini" | "meio" | "fim">("ini");

  const mover = (d: 1 | -1) => {
    const t = trilho.current;
    if (t) t.scrollBy({ left: d * t.clientWidth, behavior: "smooth" });
  };

  const seta = (d: 1 | -1) => (
    <button aria-label={d === 1 ? "Próximos ativos" : "Ativos anteriores"} disabled={fim === (d === 1 ? "fim" : "ini")} onClick={() => mover(d)}
      className={`hidden size-12 shrink-0 place-items-center rounded-full text-white shadow-md transition-opacity disabled:opacity-35 sm:grid bg-vivo`}>
      {d === 1 ? <ChevronRight /> : <ChevronLeft />}
    </button>
  );

  return (
    <section id="produto" className="produto-campo flex scroll-mt-14 items-center overflow-hidden px-5 py-10 sm:px-8 lg:min-h-[calc(100svh-60px)] lg:py-6" aria-labelledby="t-produto">
      <div className="mx-auto w-full max-w-[80rem]">
        <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,42rem)_auto] lg:justify-center lg:gap-16">
          <Reveal className="text-center lg:text-left">
            <p className={`font-semibold text-vivo`}>{rotulo}</p>
            <h2 id={`t-produto`} className="mt-2 text-balance text-[2.2rem] font-bold leading-[1.08] tracking-tight sm:text-5xl">{titulo}</h2>
            <p className="mx-auto mt-4 max-w-[36em] text-lg leading-relaxed lg:mx-0">{descricao}</p>
            <Link to="/#comprar" className={`brilho mt-6 flex h-14 items-center justify-center rounded-md text-lg font-semibold cta`}>Comprar agora</Link>
          </Reveal>
          <Reveal className="order-first flex justify-center lg:order-none">
            <Embalagem className={`h-64 w-auto drop-shadow-xl transition-transform duration-300 hover:scale-[1.04] sm:h-80 lg:h-[min(23rem,42svh)] -rotate-6`} />
          </Reveal>
        </div>
        <Reveal className="mt-8 flex items-center gap-5">
          {seta(-1)}
          <ul ref={trilho} tabIndex={0} aria-label={`Ativos: ${PRODUTO.nome}`}
            onScroll={(e) => {
              const t = e.currentTarget;
              setFim(t.scrollLeft < 8 ? "ini" : t.scrollLeft + t.clientWidth > t.scrollWidth - 8 ? "fim" : "meio");
            }}
            className="flex min-w-0 flex-1 snap-x snap-mandatory gap-5 overflow-x-auto pb-1 [scrollbar-width:none] sm:gap-6">
            {ATIVOS.map(([I, nome, texto, dose, fontes]) => (
              <li key={nome} className="flex shrink-0 basis-[88%] snap-start flex-col items-center rounded-xl border border-prof/15 bg-white/85 px-4 py-5 text-center sm:basis-[calc((100%-1.5rem)/2)] lg:basis-[calc((100%-4.5rem)/4)]">
                <I className="size-7 stroke-[1.6] text-vivo" aria-hidden />
                <p className="mt-3 text-xl font-bold leading-tight">{nome}</p>
                <p className="mt-2 text-base font-semibold text-vivo">{dose}</p>
                <p className="mt-2 text-base leading-relaxed text-prof/85">{texto}</p>
                {fontes.length > 0 && <p className="mt-auto pt-3 text-base text-suave">Fontes<Citacao fontes={fontes} /></p>}
              </li>
            ))}
          </ul>
          {seta(1)}
        </Reveal>
        <p className="mx-auto mt-3 max-w-3xl text-center text-base leading-relaxed text-suave">Quantidades por 2 cápsulas. VD: valor diário de referência. Os números levam às fontes.</p>
      </div>
    </section>
  );
}
