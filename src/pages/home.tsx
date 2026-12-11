import { useEffect, useRef, useState } from "react";
import { Eye, FlaskConical, HeartPulse, Headset, Leaf, ShieldCheck, type LucideIcon } from "lucide-react";
import { ProdutoAtivos } from "@/components/ativos";
import { Beneficios } from "@/components/beneficios";
import { Evidencias } from "@/components/evidencias";
import { Compra } from "@/components/compra";
import { Faixa, Faq, Footer, Header } from "@/components/ui";
import { asset } from "@/data/produtos";
import { useHead } from "@/lib/head";

const DIFERENCIAIS: [LucideIcon, string, string][] = [
  [Eye, "Você sabe o que está escolhendo", "Ativos e quantidades apresentados de forma clara, para uma escolha mais consciente."],
  [HeartPulse, "Tecidos que trabalham juntos", "Uma composição que reúne nutrientes relacionados a ossos, matriz de colágeno e função muscular."],
  [Leaf, "Oito ativos, doses claras", "Colágeno tipo II não desnaturado, ácido hialurônico, curcumina, MSM, magnésio e vitaminas C, D3 e K2."],
  [FlaskConical, "Desenvolvimento técnico", "Uma equipe técnica reúne ingredientes selecionados e referências científicas para orientar o desenvolvimento da fórmula."],
  [ShieldCheck, "Evidências com contexto", "Resultados, doses e limites dos estudos apresentados junto às referências originais."],
  [Headset, "Estamos perto de você", "Atendimento ágil, humano e uma comunicação simples e clara."],
];

function Hero({ refHero }: { refHero: React.RefObject<HTMLElement | null> }) {
  const imagemBanner = asset("/photos/banner-bem-movere.webp");
  return (
    <section ref={refHero} id="topo" className="hero relative overflow-hidden text-white lg:min-h-svh">
      <div className="hero-scene">
        <img src={imagemBanner} alt="Frasco preto de Biowell Bem Movere sobre pedra escura, com faixas douradas ao fundo" fetchPriority="high" width={1672} height={941} className="hero-photo" />
      </div>
      <div className="hero-legibility" aria-hidden="true" />
      <Faixa className="py-3 sm:py-4 lg:absolute lg:inset-x-0 lg:bottom-0" />
      <div className="relative mx-auto flex max-w-7xl items-center px-5 py-9 lg:min-h-svh lg:px-8 lg:pb-24">
        <div className="sobe mx-auto w-full max-w-[32rem] text-center lg:mx-0 lg:max-w-[min(32rem,48%)] lg:text-left">
          <img src={asset("/brand/logo.svg")} alt="Biowell" className="mx-auto h-24 w-auto lg:-ml-9 lg:mr-0 lg:h-32" />
          <h1 className="mt-5 text-balance text-[2.5rem] font-bold leading-[1.05] tracking-tight lg:mt-6 lg:text-[3rem] lg:leading-[1.08] xl:text-[3.5rem]"><span className="lg:block">Cuidado articular para</span>{" "}<span className="text-ciano lg:block">seguir em movimento</span></h1>
          <p className="mt-5 text-balance text-lg leading-relaxed text-white/85 xl:text-xl">Bem Movere reúne cúrcuma, colágeno tipo II, MSM, ácido hialurônico, magnésio e vitaminas C, D e K em duas cápsulas ao dia.</p>
          <div className="mt-7 grid gap-2.5 lg:grid-cols-2 lg:gap-3">
            <a href="#produto" className="brilho grid h-14 place-items-center rounded-md border border-ciano/60 text-lg font-semibold text-ciano">Conhecer o produto</a>
            <a href="#comprar" className="brilho cta grid h-14 place-items-center rounded-md text-lg font-bold">Comprar agora</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Diferenciais() {
  return (
    <section id="diferenciais" className="scroll-mt-14 px-5 pb-12 pt-12 text-white sm:px-8 sm:pb-14 sm:pt-14">
      <div className="mx-auto max-w-[72rem]">
        <h2 className="text-center text-3xl font-bold tracking-tight sm:text-[2.6rem]">O cuidado que faz a <span className="text-ciano">diferença</span></h2>
        <p className="mt-2 text-center text-white/85">Mais clareza em cada escolha. Mais confiança em cada movimento.</p>
        <ul className="mt-7 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {DIFERENCIAIS.map(([I, t, d]) => (
            <li key={t} className="rounded-2xl bg-gelo p-5 text-prof transition-transform duration-300 lg:hover:-translate-y-1">
              <span className="grid size-10 place-items-center rounded-xl bg-vivo/10 text-vivo"><I className="size-5" strokeWidth={1.6} aria-hidden /></span>
              <h3 className="mt-3 text-xl font-bold leading-snug">{t}</h3>
              <p className="mt-1 text-[15px] leading-relaxed text-suave">{d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function HomePage() {
  useHead({
    title: "Biowell | Bem Movere: cuidado articular para seguir em movimento",
    description: "Conheça o Bem Movere: oito ativos, composição por porção, fundamentos sobre ossos e articulações e referências científicas dos ingredientes.",
    path: "/",
  });
  const refHero = useRef<HTMLElement>(null);
  const [visivel, setVisivel] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisivel(!e.isIntersecting), { rootMargin: "-80px 0px 0px" });
    if (refHero.current) io.observe(refHero.current);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <Header home visivel={visivel} />
      <main>
        <Hero refHero={refHero} />
        <ProdutoAtivos
          rotulo="Saúde óssea e articular · 60 cápsulas"
          titulo={<>Ossos e articulações <span className="text-vivo">cuidados em uma só fórmula</span></>}
          descricao="Colágeno tipo II não desnaturado e mais sete ativos: ácido hialurônico, curcumina, MSM, magnésio e vitaminas C, D3 e K2. Uma composição com quantidades declaradas e fundamentos científicos para conhecer o papel de cada ingrediente. Duas cápsulas ao dia."
        />
        <div className="produto-divisor" aria-hidden="true" />
        <div className="campo-claro">
        <Beneficios />
        <Evidencias />
        <Compra />
        </div>
        <div className="campo-azul">
          <Diferenciais />
        </div>
        <Faq />
      </main>
      <Footer />
    </>
  );
}
