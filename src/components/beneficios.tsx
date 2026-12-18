const cenas = [
  {
    titulo: "Na caminhada da manhã",
    texto: "O magnésio e a vitamina D ajudam os músculos a funcionar. São eles que dão impulso a cada passo.",
    arte: (
      <>
        <circle cx="108" cy="27" r="12" />
        <path opacity=".55" d="M89 27a19 19 0 0 1 38 0" />
        <path d="M45 12C40 22 32 50 45 50S50 22 45 12ZM45 50V60M64 25C60 33 54 52 64 52S68 33 64 25ZM64 52V58" />
        <path d="M19 61Q26 56 35 53M74 49Q90 49 107 56T161 60M101 54Q133 38 160 52" />
        <path d="M23 71Q47 61 79 62C115 63 64 68 54 85M96 62C132 68 85 73 107 85M119 69Q142 70 155 77" />
      </>
    ),
  },
  {
    titulo: "Ao subir as escadas",
    texto: "A vitamina K ajuda a manter os ossos saudáveis. Eles sustentam o peso do corpo na subida, degrau por degrau.",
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
    texto: "A vitamina C ajuda a formar o colágeno da cartilagem. Nos joelhos, ela amortece o impacto ao correr e pular.",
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
        <ul className="mt-8 grid divide-y divide-vivo/25 md:grid-cols-3 md:divide-x md:divide-y-0">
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
      </div>
    </section>
  );
}
