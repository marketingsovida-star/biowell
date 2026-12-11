/** Referências científicas e regulatórias citadas na página. */
export const REFERENCIAS = [
  { id: 1, autores: "Lugo JP, Saiyed ZM, Lane NE", titulo: "Colágeno tipo II não desnaturado na osteoartrite de joelho: ensaio randomizado e duplo-cego.", publicacao: "Nutrition Journal. 2016;15:14.", tipo: "Ensaio clínico", url: "https://doi.org/10.1186/s12937-016-0130-8" },
  { id: 2, autores: "Gupta A, Maffulli N", titulo: "Colágeno tipo II nativo: mecanismos e evidências no cuidado articular.", publicacao: "Annals of Medicine. 2025;57(1):2493306.", tipo: "Revisão", url: "https://doi.org/10.1080/07853890.2025.2493306" },
  { id: 3, autores: "de Carvalho JF, Davidson J", titulo: "Ácido hialurônico oral na osteoartrite e na dor lombar: revisão sistemática.", publicacao: "Mediterranean Journal of Rheumatology. 2024;35(4):557–562.", tipo: "Revisão sistemática", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11778613/" },
  { id: 4, autores: "Mathieu S et al.", titulo: "Efeitos da suplementação nutricional sobre sintomas da osteoartrite.", publicacao: "Nutrients. 2022;14(8):1607.", tipo: "Meta-análise", url: "https://doi.org/10.3390/nu14081607" },
  { id: 5, autores: "Theuwissen E et al.", titulo: "Interação da vitamina K2 (MK-7) com o tratamento anticoagulante.", publicacao: "Journal of Thrombosis and Haemostasis. 2013;11(6):1085–1092.", tipo: "Estudo de interação", url: "https://doi.org/10.1111/jth.12203" },
  { id: 6, autores: "Anvisa", titulo: "Instrução Normativa nº 28/2018 e suas atualizações: constituintes, limites e alegações para suplementos alimentares.", publicacao: "Base regulatória.", tipo: "Regulamentação", url: "https://bvsms.saude.gov.br/bvs/saudelegis/anvisa/2018/int0028_26_07_2018.html" },
  { id: 7, autores: "Anvisa", titulo: "Instrução Normativa nº 438, de 16 de abril de 2026: atualização dos requisitos para suplementos alimentares.", publicacao: "Atualização da IN nº 28/2018.", tipo: "Regulamentação", url: "https://anvisalegis-empresa.datalegis.net/action/ActionDatalegis.php?acao=detalharAto&cod_menu=8542&cod_modulo=310&numeroAto=00000438&orgao=DC%2FANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2026" },
  { id: 8, autores: "Anvisa", titulo: "Lista de ingredientes autorizados para uso em suplementos alimentares.", publicacao: "Consulta aos constituintes e às condições de uso.", tipo: "Consulta regulatória", url: "https://www.gov.br/anvisa/pt-br/assuntos/alimentos/suplementos-alimentares/consulte-a-lista-de-ingredientes-autorizados" },
] as const;

/** Mudança média do WOMAC total no dia 180, ANCOVA, tabela 4 de Lugo et al. */
export const WOMAC = [
  { grupo: "UC-II · 40 mg/dia", valor: -551, n: 54, destaque: true },
  { grupo: "Glucosamina + condroitina", valor: -454, n: 57, destaque: false },
  { grupo: "Placebo", valor: -414, n: 53, destaque: false },
] as const;
