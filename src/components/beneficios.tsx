import { useState } from "react";
import { Link } from "react-router-dom";
import { Activity, ArrowRight, Bone, Citrus, Droplets, Layers, Zap } from "lucide-react";
import { Citacao } from "@/components/citacao";

const BS = [
  { zona: "cart", icon: Layers, titulo: "Cartilagem", texto: "O colágeno tipo II não desnaturado é estudado pela interação com o sistema imune intestinal, via tolerância oral.", ativos: "Colágeno tipo II · 1,6 mg", fontes: [1, 2] },
  { zona: "osso", icon: Bone, titulo: "Osso subcondral", texto: "Abaixo da cartilagem, o osso dá sustentação à articulação. A vitamina K auxilia sua manutenção e a D, a absorção de cálcio e fósforo.", ativos: "K2 · 120 µg + D3 · 2.000 UI + magnésio", fontes: [6] },
  { zona: "cart", icon: Citrus, titulo: "Matriz de colágeno", texto: "A vitamina C auxilia na formação do colágeno, que participa da estrutura de ossos e cartilagens.", ativos: "Vitamina C · 100 mg · 100% VD", fontes: [6] },
  { zona: "liquido", icon: Droplets, titulo: "Líquido sinovial", texto: "O ácido hialurônico integra naturalmente o líquido que contribui para a lubrificação das articulações.", ativos: "Ácido hialurônico · 50 mg", fontes: [3] },
  { zona: "liquido", icon: Activity, titulo: "Sinóvia", texto: "A membrana sinovial reveste a articulação. A curcumina é investigada em estudos de sintomas articulares; o MSM fornece enxofre orgânico.", ativos: "Curcumina · 130 mg + MSM · 100 mg", fontes: [4] },
  { zona: "musculo", icon: Zap, titulo: "Músculos", texto: "A musculatura contribui para a estabilidade do joelho. Vitamina D e magnésio auxiliam no funcionamento muscular.", ativos: "Vitamina D3 + magnésio · 63 mg", fontes: [6] },
];

const FEMUR = "M150 0V150C150 200 90 205 88 255C87 300 130 318 165 308C185 302 190 285 200 285C210 285 215 302 235 308C270 318 313 300 312 255C310 205 250 200 250 150V0Z";
const TIBIA = "M96 362C96 344 120 342 160 347C185 349 190 338 200 338C210 338 215 349 240 347C280 342 304 344 304 362C304 410 250 430 248 480L246 600H154L152 480C150 430 96 410 96 362Z";


/** Seis tecidos em torno do joelho, com uma explicação compartilhada para a seleção. */
export function Beneficios() {
  const [selecionado, setSelecionado] = useState(1);
  const zona = BS[selecionado].zona;
  const z = (nome: string) => ({ className: `zona z-${nome} ${zona === nome ? "on" : ""}`, onClick: () => setSelecionado(BS.findIndex((b) => b.zona === nome)) });

  const card = (i: number) => {
    const { icon: I, titulo, ativos } = BS[i];
    const on = selecionado === i;
    const posicao = ["lg:col-start-1 lg:row-start-1", "lg:col-start-1 lg:row-start-2", "lg:col-start-1 lg:row-start-3", "lg:col-start-3 lg:row-start-1", "lg:col-start-3 lg:row-start-2", "lg:col-start-3 lg:row-start-3"][i];
    return (
      <button key={titulo} aria-pressed={on} aria-controls="tecido-info" onClick={() => setSelecionado(i)} className={`${posicao} flex min-h-14 items-center gap-2.5 rounded-xl border bg-white p-3 text-left transition-[border-color,box-shadow] sm:gap-3 sm:p-4 lg:min-h-24 ${on ? "border-vivo shadow-md shadow-vivo/10" : "border-prof/15 hover:border-vivo/50"}`}>
        <span className={`grid size-8 shrink-0 place-items-center rounded-lg transition-colors sm:size-10 ${on ? "bg-vivo text-white" : "bg-vivo/8 text-vivo"}`}><I className="size-5" strokeWidth={1.7} aria-hidden /></span>
        <span className="min-w-0"><span className="block text-base font-bold leading-tight sm:text-xl">{titulo}</span><span className="mt-1.5 hidden text-base leading-snug text-vivo lg:block">{ativos}</span></span>
      </button>
    );
  };

  return (
    <section id="beneficios" className="scroll-mt-16 px-5 py-10 sm:px-8 sm:py-12" aria-labelledby="t-ben">
      <div className="mx-auto w-full max-w-[76rem]">
        <h2 id="t-ben" className="text-center text-balance text-3xl font-bold leading-tight tracking-tight sm:text-[2.6rem]">Da cartilagem ao osso: <span className="text-vivo">cada tecido importa</span></h2>
        <p className="mx-auto mt-3 max-w-[42em] text-center text-lg leading-relaxed text-suave">Selecione um tecido para conhecer os ativos e seus fundamentos.</p>

        <div role="group" aria-label="Tecidos da articulação" className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-[minmax(0,1fr)_17rem_minmax(0,1fr)] lg:gap-x-8">
          <div className="col-span-2 grid place-items-center lg:col-span-1 lg:col-start-2 lg:row-span-3 lg:row-start-1">
            <svg viewBox="20 70 360 450" role="img" aria-label={`Ilustração de um joelho com destaque para ${BS[selecionado].titulo.toLowerCase()}`} className="h-40 w-auto max-w-full sm:h-48 lg:h-80" style={{ mask: "linear-gradient(transparent, #000 12%, #000 88%, transparent)" }}>
              <path className="z-pele" d="M62 0C66 110 26 190 34 290C40 390 74 450 80 600H320C326 450 360 390 366 290C374 190 334 110 338 0Z" />
            <path {...z("musculo")} d="M96 0C100 120 52 200 54 300C56 390 96 440 104 600H296C304 440 344 390 346 300C348 200 300 120 304 0Z" />
            <ellipse {...z("liquido")} cx="200" cy="322" rx="134" ry="72" />
            <g {...z("osso")}><path d={FEMUR} /><path d={TIBIA} /></g>
            <g {...z("cart")}>
              <path d="M91 264C93 302 132 316 165 307C185 301 190 286 200 286C210 286 215 301 235 307C268 316 307 302 309 264" />
              <path d="M102 356C108 346 130 345 160 349C185 351 190 341 200 341C210 341 215 351 240 349C270 345 292 346 298 356" />
            </g>
          
            </svg>
          </div>
          {BS.map((_, i) => card(i))}
        </div>
        <div id="tecido-info" aria-live="polite" aria-atomic="true" className="mt-4 grid items-center gap-3 rounded-xl border border-prof/15 bg-white/80 p-4 lg:grid-cols-[1fr_auto] lg:gap-6 lg:px-5">
          <div><p className="mb-2 text-base font-semibold text-vivo lg:hidden">{BS[selecionado].ativos}</p><p className="text-[17px] leading-relaxed text-suave">{BS[selecionado].texto}</p></div>
          <p className="whitespace-nowrap text-base text-suave">Fontes<Citacao fontes={BS[selecionado].fontes} /></p>
        </div>

        <Link to="/#comprar" className="brilho mx-auto mt-5 flex min-h-12 w-full items-center justify-center gap-3 rounded-md cta px-6 py-3 text-center text-lg font-semibold leading-tight lg:max-w-xl">Quero cuidar dos ossos e articulações <ArrowRight className="size-5 shrink-0" /></Link>
      </div>
    </section>
  );
}
