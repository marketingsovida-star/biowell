import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const cenas = [
  {
    titulo: "Na caminhada da manhã",
    texto: "A cada passo, os músculos das pernas entram em ação. O magnésio e a vitamina D auxiliam no funcionamento muscular.",
    arte: (
      <>
        <circle cx="99" cy="32" r="13" />
        <path d="M18 60Q61 31 100 55T164 58M82 49Q128 30 161 52" />
        <path d="M22 72Q51 56 82 59C128 64 59 67 57 85M87 59C142 65 85 69 110 85M112 62Q141 62 158 74" />
        <path d="M46 62V26M46 56C33 55 45 16 46 13C47 16 59 55 46 56ZM60 59V38M60 53C51 52 59 30 60 28C61 30 69 52 60 53Z" />
        <path opacity=".45" d="M30 76L49 69M39 79L55 72M119 70L139 78M131 69L147 75M76 31a23 23 0 0 1 46 0" />
      </>
    ),
  },
  {
    titulo: "Ao subir as escadas",
    texto: "Quando você passa de um degrau ao outro, os ossos sustentam o peso do corpo. A vitamina K auxilia na manutenção dos ossos.",
    arte: (
      <>
        <path d="M30 82H54V72H70V62H86V52H102V42H140M54 82H148M102 42V28a18 18 0 0 1 36 0V42" />
        <path d="M111 42V28a9 9 0 0 1 18 0V42M54 72H138V42M70 62H138M86 52H138" />
        <path opacity=".48" d="M76 82V72M97 72V62M116 62V52M127 52V42M30 69L89 32M33 74L92 37M38 64V79M86 35V48" />
        <circle cx="60" cy="25" r="9" />
      </>
    ),
  },
  {
    titulo: "Ao brincar com as crianças",
    texto: "Correr e se agachar na brincadeira mobilizam as articulações. A vitamina C auxilia na formação do colágeno, presente nas cartilagens.",
    arte: (
      <>
        <g transform="rotate(24 109 36)" strokeLinejoin="round">
          <path d="M109 6L134 26L109 65L84 26Z M109 6V65M84 26Q109 20 134 26" />
          <path opacity=".5" d="M94 23L106 13M131 26L112 56" />
        </g>
        <path d="M97 62C92 82 61 54 47 84M80 70L74 65L74 74ZM80 70L86 66L86 75ZM58 73L51 71L55 79ZM58 73L61 66L65 74Z" />
        <path opacity=".55" d="M26 40H69Q76 40 76 34Q76 26 66 28C64 14 44 15 43 31Q32 29 32 40M37 47H56M125 68H154M132 74H146" />
      </>
    ),
  },
];

export function Beneficios() {
  return (
    <section id="beneficios" className="scroll-mt-16 px-5 py-12 text-center sm:px-8 sm:py-16" aria-labelledby="t-ben">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow">Benefícios</p>
        <h2 id="t-ben" className="mt-3 text-balance">O que move <span className="text-vivo">o seu dia?</span></h2>
        <p className="mx-auto max-w-2xl text-balance text-lg leading-relaxed text-prof/85">
          Veja como os nutrientes do Bem Movere participam do cuidado com o seu corpo nos movimentos do dia a dia.
        </p>
        <ul className="my-8 grid divide-y divide-vivo/25 md:grid-cols-3 md:divide-x md:divide-y-0">
          {cenas.map(({ titulo, texto, arte }) => (
            <li key={titulo} className="flex items-center gap-3 py-5 text-left max-[380px]:flex-col max-[380px]:text-center md:flex-col md:px-5 md:py-2 md:text-center lg:px-8">
              <svg viewBox="0 0 180 96" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
                className="w-28 shrink-0 text-ciano md:w-44" style={{ filter: "drop-shadow(0 0 12px #d2ae6e55)" }}>
                {arte}
              </svg>
              <div>
                <h3 className="font-serif text-2xl font-semibold leading-tight lg:text-3xl">{titulo}</h3>
                <p className="mt-2 text-base leading-relaxed text-prof/80">{texto}</p>
              </div>
            </li>
          ))}
        </ul>
        <Link to="/#comprar" className="brilho cta mx-auto flex min-h-12 w-full max-w-md items-center justify-center gap-3 rounded-md px-6 py-3 text-lg font-semibold leading-tight">Escolher meu kit <ArrowRight aria-hidden="true" className="size-5 shrink-0" /></Link>
      </div>
    </section>
  );
}
