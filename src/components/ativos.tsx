import { useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Activity, Atom, Bone, ChevronLeft, ChevronRight, Citrus, Droplets, Layers, Leaf, SunMedium, type LucideIcon } from "lucide-react";
import { Embalagem } from "@/components/embalagem";
import { Reveal } from "@/components/reveal";
import { PRODUTO } from "@/data/produtos";

type Ativo = [LucideIcon, string, string, string];

const ATIVOS: Ativo[] = [
  [Layers, "Colágeno tipo II", "Ajuda a manter a função das articulações ao dobrar e esticar os joelhos.", "1,6 mg"],
  [Droplets, "Ácido hialurônico", "Faz parte do líquido que lubrifica as articulações e reduz o atrito a cada passo.", "50 mg"],
  [Activity, "MSM", "Contém enxofre, presente nas proteínas que formam os músculos.", "100 mg"],
  [Leaf, "Curcumina", "Ativo da cúrcuma que compõe a fórmula de cuidado diário com as articulações.", "130 mg"],
  [Bone, "Vitamina K2", "Ajuda a manter os ossos que sustentam seu corpo quando você fica de pé.", "120 µg"],
  [SunMedium, "Vitamina D3", "Ajuda o corpo a absorver o cálcio dos alimentos para formar os ossos.", "2.000 UI"],
  [Atom, "Magnésio", "Ajuda os músculos a trabalhar quando você se levanta da cadeira.", "63 mg"],
  [Citrus, "Vitamina C", "Ajuda a formar o colágeno presente nos tendões que ligam músculos e ossos.", "100 mg"],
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
      className={`hidden size-12 shrink-0 place-items-center rounded-full border border-ciano/60 text-ciano transition-opacity disabled:opacity-30 sm:grid`}>
      {d === 1 ? <ChevronRight /> : <ChevronLeft />}
    </button>
  );

  return (
    <section id="produto" className="produto-campo flex scroll-mt-14 items-center overflow-hidden px-5 py-10 sm:px-8 lg:min-h-[calc(100svh-60px)] lg:py-6" aria-labelledby="t-produto">
      <div className="mx-auto w-full max-w-[80rem]">
        <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,42rem)_auto] lg:justify-center lg:gap-16">
          <Reveal className="text-center lg:text-left">
            <p className="eyebrow">{rotulo}</p>
            <h2 id={`t-produto`} className="mt-3 text-balance">{titulo}</h2>
            <p className="mx-auto mt-5 max-w-[32em] text-lg leading-relaxed text-suave lg:mx-0">{descricao}</p>
            <Link to="/#comprar" className={`brilho mt-6 flex h-14 items-center justify-center rounded-md text-lg font-semibold cta`}>Comprar agora</Link>
          </Reveal>
          <Reveal className="order-first flex justify-center lg:order-none">
            <div className="halo my-6 lg:mx-16"><Embalagem className="h-64 w-auto drop-shadow-2xl transition-transform duration-300 hover:scale-[1.04] sm:h-80 lg:h-[min(23rem,42svh)]" /></div>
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
            {ATIVOS.map(([I, nome, texto, dose]) => (
              <li key={nome} className="flex shrink-0 basis-[88%] snap-start joia flex-col items-center rounded-xl px-4 py-6 text-center sm:basis-[calc((100%-1.5rem)/2)] lg:basis-[calc((100%-4.5rem)/4)]">
                <span className="medalha"><I className="size-5 stroke-[1.5]" aria-hidden /></span>
                <p className="mt-3 font-serif text-2xl font-semibold leading-tight">{nome}</p>
                <p className="foil mt-1 text-lg font-bold tracking-wide">{dose}</p>
                <p className="mt-2 text-balance text-[15px] leading-relaxed text-prof/80">{texto}</p>
              </li>
            ))}
          </ul>
          {seta(1)}
        </Reveal>
        <p className="mx-auto mt-3 max-w-3xl text-center text-base leading-relaxed text-suave">Quantidades por porção de 2 cápsulas.</p>
      </div>
    </section>
  );
}
