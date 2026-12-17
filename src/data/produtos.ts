/* ---------- Biowell: produto, marca e contato ---------- */

// Domínio oficial da Biowell.
export const BASE_URL = "https://usebiowell.com.br";
// Enquanto true, o site pede para não aparecer no Google. Trocar para false no lançamento (e tirar o robots do index.html).
export const EM_APROVACAO: boolean = true;
export const asset = (p: string) => `${import.meta.env.BASE_URL.replace(/\/$/, "")}${p}`;

export type Item = { nome: string; qtd: string; nota?: string };

/** Preço e link vazios = "Quero ser avisado". */
export type Opcao = { qtd: 1 | 3 | 5; label: string; preco?: string; parcela?: string; economia?: string; selo?: string; link?: string };
const opcoes = (um: string, varios: string): Opcao[] => [
  { qtd: 1, label: "1 " + um },
  { qtd: 3, label: "3 " + varios, selo: "90 dias de cuidado" },
  { qtd: 5, label: "5 " + varios },
];

export type Produto = {
  nome: string;
  chamada: string;
  descricao: string;
  destaques: string[];
  ficha: [string, string][];
  paraQuem: string;
  modoUso: string;
  composicaoTitulo: string;
  composicao: Item[];
  aviso: string;
  /** Mockup da embalagem em /public. Vazio = mostra a silhueta ilustrada. */
  imagem?: string;
  opcoes: Opcao[];
};

export const PRODUTO: Produto = {
  nome: "Bem Movere",
  imagem: "/products/biowell-bem-movere.webp",
  chamada: "Cúrcuma, colágeno tipo II, MSM, ácido hialurônico, magnésio e vitaminas C, D e K.",
  descricao:
    "Colágeno tipo II, ácido hialurônico, MSM e cúrcuma ao lado do magnésio e das vitaminas C, D e K2. Uma única fórmula em cápsulas para acompanhar a sua rotina.",
  destaques: [
    "Colágeno tipo II não desnaturado, que auxilia na manutenção da função articular",
    "Vitamina C, que auxilia na formação do colágeno",
    "Vitamina D, que auxilia na absorção do cálcio",
    "Vitamina K, que auxilia na manutenção dos ossos",
    "Magnésio, que auxilia no funcionamento muscular",
  ],
  ficha: [["Forma", "Cápsulas"], ["Conteúdo", "60 cápsulas de 500 mg"], ["Porção", "2 cápsulas ao dia"]],
  opcoes: opcoes("frasco", "frascos"),
  paraQuem: "Adultos a partir de 19 anos que querem incluir o cuidado com ossos e articulações no dia a dia.",
  modoUso: "Ingerir 2 (duas) cápsulas ao dia. Após aberto, consumir preferencialmente em até 60 dias. Conservar ao abrigo da luz, calor e umidade.",
  composicaoTitulo: "Em cada porção de 2 cápsulas",
  composicao: [
    { nome: "Colágeno tipo II não desnaturado", qtd: "1,6 mg", nota: "Auxilia na manutenção da função articular." },
    { nome: "Ácido hialurônico", qtd: "50 mg", nota: "Presente naturalmente no líquido que lubrifica as articulações." },
    { nome: "MSM", qtd: "100 mg", nota: "Fonte de enxofre orgânico, mineral que compõe o tecido conectivo." },
    { nome: "Curcumina", qtd: "130 mg", nota: "Extraída dos rizomas da Curcuma longa, rica em curcuminoides." },
    { nome: "Magnésio", qtd: "63 mg", nota: "Auxilia na formação de ossos e no funcionamento muscular." },
    { nome: "Vitamina C", qtd: "100 mg", nota: "Auxilia na formação do colágeno." },
    { nome: "Vitamina D3", qtd: "50 µg (2.000 UI)", nota: "333% do valor diário. Auxilia na formação de ossos e na absorção de cálcio e fósforo." },
    { nome: "Vitamina K2 (MK-7)", qtd: "120 mcg", nota: "Auxilia na manutenção dos ossos." },
  ],
  aviso:
    "Este produto não é um medicamento. Uso adulto a partir de 19 anos. Não exceder a recomendação diária de consumo indicada na embalagem. Não deve ser consumido por gestantes, lactantes, crianças, pessoas com doenças hepáticas, biliares ou úlceras gástricas. Pessoas com enfermidades ou que usam medicamentos, principalmente anticoagulantes, devem consultar seu médico antes do uso. Alérgicos: pode conter derivados de soja, peixe, crustáceos (caranguejo), amendoim, amêndoa, avelã, castanha de caju, castanha-do-brasil, macadâmias, nozes, pistache e castanhas. Não contém glúten.",
};

export const FAQ: [string, string][] = [
  [
    "Pra que serve o Bem Movere?",
    "É um suplemento alimentar pro cuidado diário com articulações, ossos e músculos."
  ],
  [
    "Ele tira a dor?",
    "Não podemos prometer isso. O Bem Movere não é remédio e não trata dor nem doença. Se você sente dor, procure um médico pra descobrir a causa."
  ],
  [
    "Em quanto tempo eu vou sentir diferença?",
    "Cada pessoa responde de um jeito, por isso não damos prazo. O que ajuda é manter a rotina: duas cápsulas por dia, movimento e boa alimentação."
  ],
  [
    "Como eu tomo?",
    "Duas cápsulas por dia, com água."
  ],
  [
    "Quanto tempo dura um frasco?",
    "30 dias."
  ],
  [
    "Posso tomar junto com os meus remédios?",
    "Converse antes com o seu médico e leve o rótulo. Quem usa anticoagulante precisa de atenção especial, por causa da vitamina K2."
  ],
  [
    "Quem não pode tomar?",
    "Gestantes, mulheres que amamentam, menores de 19 anos e pessoas com doença no fígado, na vesícula ou úlcera no estômago."
  ],
  [
    "Tem glúten? E alergia?",
    "Não contém glúten. Pode conter derivados de soja, peixe, crustáceos (caranguejo), amendoim, amêndoa, avelã, castanha de caju, castanha-do-brasil, macadâmias, nozes, pistache e castanhas. O colágeno da fórmula vem do frango."
  ],
  [
    "É aprovado pela Anvisa?",
    "É um alimento notificado na Anvisa, com o número 25351137985202535, que também está no rótulo."
  ],
  [
    "Como eu pago e quando chega?",
    "As formas de pagamento, o frete e o prazo pro seu CEP aparecem antes de você finalizar a compra."
  ]
];
