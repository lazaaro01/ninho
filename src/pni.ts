export const official =
  "https://www.gov.br/saude/pt-br/vacinacao/arquivos/calendario-nacional-de-vacinacao-crianca";
export type Dose = {
  id: string;
  name: string;
  dose: string;
  age: number;
  condition?: string;
  note?: string;
  description: string;
};
const rotavirus =
  "Há limites de idade e intervalo entre as doses. Confirme o esquema com a unidade de saúde.";
const covid =
  "Esquema de referência da tabela do PNI. O número de doses pode variar conforme o produto, histórico e condição clínica.";
const defs = {
  hb: ["Hepatite B", "Protege contra hepatite B e hepatite D."],
  bcg: ["BCG", "Protege contra formas graves de tuberculose."],
  penta: [
    "Pentavalente",
    "Protege contra difteria, tétano, coqueluche, hepatite B e infecções pelo Haemophilus influenzae tipo b.",
  ],
  vip: [
    "Poliomielite (VIP)",
    "Protege contra a poliomielite, também chamada de paralisia infantil.",
  ],
  rota: ["Rotavírus humano", "Protege contra gastroenterite causada pelo rotavírus."],
  pneumo20: ["Pneumocócica 20-valente", "Protege contra doenças pneumocócicas invasivas."],
  pneumo10: ["Pneumocócica 10-valente", "Protege contra doenças pneumocócicas invasivas."],
  men: ["Meningocócica C", "Protege contra doenças meningocócicas do sorogrupo C."],
  acwy: ["Meningocócica ACWY", "Protege contra doenças meningocócicas dos sorogrupos A, C, W e Y."],
  flu: ["Influenza trivalente", "Protege contra a gripe."],
  covid: ["COVID-19", "Protege contra formas graves da COVID-19."],
  yellow: ["Febre amarela", "Protege contra a febre amarela."],
  scr: ["Tríplice viral (SCR)", "Protege contra sarampo, caxumba e rubéola."],
  dtp: ["DTP", "Protege contra difteria, tétano e coqueluche."],
  var: ["Varicela", "Protege contra a catapora."],
  ha: ["Hepatite A", "Protege contra a hepatite A."],
  hpv: ["HPV4", "Protege contra infecções pelos tipos de HPV contemplados pela vacina."],
};
function item(
  age: number,
  key: keyof typeof defs,
  dose: string,
  note?: string,
  condition?: string,
): Dose {
  const [name, description] = defs[key];
  return {
    id: `${age}-${key}-${condition ? "especial" : "rotina"}`,
    age,
    name,
    description,
    dose,
    note,
    condition,
  };
}
export const doses = [
  item(0, "bcg", "Dose única"),
  item(0, "hb", "1 dose"),
  item(2, "penta", "1ª dose"),
  item(2, "vip", "1ª dose"),
  item(2, "rota", "1ª dose", rotavirus),
  item(2, "pneumo20", "1ª dose"),
  item(3, "men", "1ª dose"),
  item(4, "penta", "2ª dose"),
  item(4, "vip", "2ª dose"),
  item(4, "rota", "2ª dose", rotavirus),
  item(4, "pneumo10", "2ª dose"),
  item(5, "men", "2ª dose"),
  item(6, "penta", "3ª dose"),
  item(6, "vip", "3ª dose"),
  item(
    6,
    "flu",
    "1ª dose",
    "Vacinação anual dos 6 meses até 5 anos, 11 meses e 29 dias. Na primeira vacinação, são 2 doses com intervalo de 30 dias.",
  ),
  item(6, "covid", "1ª dose", covid),
  item(
    6,
    "yellow",
    "Dose excepcional",
    "Entre 6 e 8 meses, somente diante de alto risco de exposição e após avaliação do serviço de saúde.",
    "Dos 6 aos 8 meses · casos excepcionais",
  ),
  item(7, "covid", "2ª dose", covid),
  item(9, "covid", "3ª dose", covid),
  item(9, "yellow", "1 dose"),
  item(12, "pneumo20", "Reforço"),
  item(12, "acwy", "1 dose"),
  item(12, "scr", "1ª dose"),
  item(15, "dtp", "1º reforço"),
  item(15, "vip", "1º reforço"),
  item(15, "scr", "2ª dose"),
  item(
    15,
    "var",
    "1ª dose",
    "Na indisponibilidade da monovalente, a tetraviral pode ser usada pela equipe de saúde.",
  ),
  item(15, "ha", "1 dose"),
  item(48, "dtp", "2º reforço"),
  item(48, "vip", "2º reforço"),
  item(48, "var", "2ª dose"),
  item(48, "yellow", "Reforço"),
  item(
    60,
    "pneumo20",
    "1 dose",
    "Somente para povos indígenas sem histórico de vacinação pneumocócica conjugada.",
    "Indicação específica",
  ),
  item(
    108,
    "hpv",
    "1 dose",
    "Em caso de atraso ou situação especial, confirme a orientação com a unidade de saúde.",
  ),
];
