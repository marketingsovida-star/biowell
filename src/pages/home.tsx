import { useEffect, useRef, useState } from "react";
import { Eye, FlaskConical, HeartPulse, Headset, Leaf, ShieldCheck, type LucideIcon } from "lucide-react";
import { ProdutoAtivos } from "@/components/ativos";
import { Beneficios } from "@/components/beneficios";
import { Compra } from "@/components/compra";
import { Faixa, Faq, Footer, Header } from "@/components/ui";
import { asset } from "@/data/produtos";
import { useHead } from "@/lib/head";

const DIFERENCIAIS: [LucideIcon, string, string][] = [
  [Eye, "Fórmula transparente", "Cada ativo com a sua quantidade declarada."],
  [HeartPulse, "Cuidado completo", "Ossos, cartilagens e músculos na mesma fórmula."],
  [Leaf, "Oito ativos selecionados", "Do colágeno tipo II às vitaminas C, D3 e K2."],
  [FlaskConical, "Rigor técnico", "Fabricado sob responsabilidade farmacêutica."],
  [ShieldCheck, "Notificado na Anvisa", "Produzido no Brasil, dentro das normas."],
  [Headset, "Atendimento próximo", "Suporte ágil e humano, do pedido à entrega."],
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
        <div className="sobe mx-auto w-full max-w-[32rem] text-center lg:mx-0 lg:max-w-[min(35rem,46%)] lg:text-left">
          <img src={asset("/brand/logo-metalica.webp")} alt="Biowell" width={900} height={770} className="mx-auto h-24 w-auto lg:mx-0 lg:h-28" />
          <p className="mt-6"><span className="eyebrow">Suplemento alimentar em cápsulas</span></p>
          <h1 className="mt-4 text-balance"><span className="lg:block">Cuidado articular para</span>{" "}<span className="text-ciano lg:block">seguir em movimento</span></h1>
          <p className="mt-5 text-balance text-lg leading-relaxed text-white/85 xl:text-xl">Bem Movere: oito ativos selecionados para ossos e articulações, em duas cápsulas ao dia.</p>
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
        <p className="text-center"><span className="eyebrow">A assinatura Biowell</span></p>
        <h2 className="mt-3 text-center">O cuidado que faz a <span className="text-ciano">diferença</span></h2>
        <p className="mt-4 text-center text-suave">Mais clareza em cada escolha. Mais confiança em cada movimento.</p>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {DIFERENCIAIS.map(([I, t, d]) => (
            <li key={t} className="joia flex flex-col items-center rounded-2xl px-6 py-7 text-center lg:hover:-translate-y-1">
              <span className="medalha"><I className="size-5" strokeWidth={1.5} aria-hidden /></span>
              <h3 className="mt-4 font-serif text-2xl font-semibold leading-snug">{t}</h3>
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
    description: "Biowell Bem Movere: oito ativos para ossos e articulações em duas cápsulas ao dia.",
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
          rotulo="Bem Movere · 60 cápsulas"
          titulo={<>Ossos e articulações <span className="text-vivo">cuidados em uma só fórmula</span></>}
          descricao="Colágeno tipo II, ácido hialurônico, curcumina e MSM, com magnésio e vitaminas C, D3 e K2. Duas cápsulas ao dia."
        />
        <div className="produto-divisor" aria-hidden="true" />
        <div className="campo-claro">
        <Beneficios />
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
