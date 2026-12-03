import { diffDays } from "@/lib/liturgia";

/**
 * Índice de santos do site.
 *
 * Como adicionar um santo à lista: acrescente um item em SAINTS.
 * Como publicar a história aprofundada de um santo: veja lib/historias-santos/index.ts.
 * Quem tem história ganha página e link automaticamente; os demais aparecem só na lista.
 */

export type SaintTag = "conhecido" | "impacto";

export interface Saint {
    /** Usado na URL: /formacao-liturgica/historias-dos-santos/<slug> */
    slug: string;
    name: string;
    /** Dia e mês da celebração no calendário romano / do Brasil. */
    feast: { day: number; month: number };
    /** Ex.: "1181–1226" ou "séc. IV". */
    period: string;
    martyr: boolean;
    /** "conhecido": muito popular entre os fiéis. "impacto": marcou a história da Igreja. */
    tags: SaintTag[];
    /** Uma frase, objetiva. */
    summary: string;
    /** Página do site que já fala deste santo, quando não há história completa. */
    href?: string;
}

export const SAINTS: Saint[] = [
    { slug: "francisco-de-assis", name: "São Francisco de Assis", feast: { day: 4, month: 10 }, period: "1181–1226", martyr: false, tags: ["conhecido", "impacto"], summary: "Fundador dos franciscanos, o santo da pobreza, da paz e do louvor à criação." },
    { slug: "antonio-de-padua", name: "Santo Antônio de Pádua", feast: { day: 13, month: 6 }, period: "1195–1231", martyr: false, tags: ["conhecido"], summary: "Frade franciscano nascido em Lisboa, grande pregador e doutor da Igreja." },
    { slug: "teresinha-do-menino-jesus", name: "Santa Teresinha do Menino Jesus", feast: { day: 1, month: 10 }, period: "1873–1897", martyr: false, tags: ["conhecido"], summary: "Carmelita francesa que ensinou o “pequeno caminho” da confiança; doutora da Igreja." },
    { slug: "teresa-de-avila", name: "Santa Teresa de Ávila", feast: { day: 15, month: 10 }, period: "1515–1582", martyr: false, tags: ["impacto"], summary: "Reformadora do Carmelo e doutora da Igreja, mestra da oração." },
    { slug: "agostinho", name: "Santo Agostinho", feast: { day: 28, month: 8 }, period: "354–430", martyr: false, tags: ["conhecido", "impacto"], summary: "Bispo de Hipona e doutor da Igreja, autor das Confissões." },
    { slug: "monica", name: "Santa Mônica", feast: { day: 27, month: 8 }, period: "séc. IV", martyr: false, tags: ["conhecido"], summary: "Mãe de Santo Agostinho, modelo de perseverança na oração pelos filhos." },
    { slug: "tomas-de-aquino", name: "São Tomás de Aquino", feast: { day: 28, month: 1 }, period: "1225–1274", martyr: false, tags: ["impacto"], summary: "Frade dominicano, autor da Suma Teológica e doutor da Igreja." },
    { slug: "bento", name: "São Bento", feast: { day: 11, month: 7 }, period: "c. 480–547", martyr: false, tags: ["impacto"], summary: "Pai do monaquismo ocidental e autor da Regra que leva seu nome; padroeiro da Europa." },
    { slug: "domingos", name: "São Domingos", feast: { day: 8, month: 8 }, period: "1170–1221", martyr: false, tags: ["impacto"], summary: "Fundador da Ordem dos Pregadores, os dominicanos." },
    { slug: "inacio-de-loyola", name: "Santo Inácio de Loyola", feast: { day: 31, month: 7 }, period: "1491–1556", martyr: false, tags: ["impacto"], summary: "Fundador da Companhia de Jesus e autor dos Exercícios Espirituais." },
    { slug: "francisco-xavier", name: "São Francisco Xavier", feast: { day: 3, month: 12 }, period: "1506–1552", martyr: false, tags: ["impacto"], summary: "Missionário jesuíta na Índia e no Japão, padroeiro das missões." },
    { slug: "catarina-de-sena", name: "Santa Catarina de Sena", feast: { day: 29, month: 4 }, period: "1347–1380", martyr: false, tags: ["impacto"], summary: "Dominicana leiga, doutora da Igreja e padroeira da Itália e da Europa." },
    { slug: "clara-de-assis", name: "Santa Clara de Assis", feast: { day: 11, month: 8 }, period: "1194–1253", martyr: false, tags: ["conhecido"], summary: "Companheira de Francisco e fundadora das Clarissas." },
    { slug: "rita-de-cassia", name: "Santa Rita de Cássia", feast: { day: 22, month: 5 }, period: "1381–1457", martyr: false, tags: ["conhecido"], summary: "Esposa, mãe e viúva que se tornou religiosa agostiniana; invocada nas causas difíceis." },
    { slug: "nicolau", name: "São Nicolau", feast: { day: 6, month: 12 }, period: "séc. IV", martyr: false, tags: ["conhecido"], summary: "Bispo de Mira, na atual Turquia, lembrado por sua caridade." },
    { slug: "joao-maria-vianney", name: "São João Maria Vianney", feast: { day: 4, month: 8 }, period: "1786–1859", martyr: false, tags: [], summary: "O Cura d’Ars, padroeiro dos párocos, confessor de multidões." },
    { slug: "dom-bosco", name: "São João Bosco", feast: { day: 31, month: 1 }, period: "1815–1888", martyr: false, tags: ["conhecido"], summary: "Educador de jovens e fundador dos salesianos." },
    { slug: "padre-pio", name: "São Pio de Pietrelcina", feast: { day: 23, month: 9 }, period: "1887–1968", martyr: false, tags: ["conhecido"], summary: "Frade capuchinho italiano, o Padre Pio, conhecido como confessor." },
    { slug: "madre-teresa", name: "Santa Teresa de Calcutá", feast: { day: 5, month: 9 }, period: "1910–1997", martyr: false, tags: ["conhecido"], summary: "Fundadora das Missionárias da Caridade, serviu os mais pobres de Calcutá." },
    { slug: "joao-paulo-ii", name: "São João Paulo II", feast: { day: 22, month: 10 }, period: "1920–2005", martyr: false, tags: ["conhecido", "impacto"], summary: "Papa de 1978 a 2005, canonizado em 2014." },
    { slug: "frei-galvao", name: "Santo Frei Galvão", feast: { day: 25, month: 10 }, period: "1739–1822", martyr: false, tags: [], summary: "Primeiro santo nascido no Brasil, canonizado em 2007." },
    { slug: "irma-dulce", name: "Santa Dulce dos Pobres", feast: { day: 13, month: 8 }, period: "1914–1992", martyr: false, tags: ["conhecido"], summary: "A Irmã Dulce, que dedicou a vida aos pobres de Salvador; canonizada em 2019." },
    { slug: "jose-de-anchieta", name: "São José de Anchieta", feast: { day: 9, month: 6 }, period: "1534–1597", martyr: false, tags: [], summary: "Jesuíta e missionário, um dos fundadores da cidade de São Paulo; canonizado em 2014." },
    { slug: "madre-paulina", name: "Santa Paulina", feast: { day: 9, month: 7 }, period: "1865–1942", martyr: false, tags: [], summary: "Italiana de nascimento, viveu no Brasil e fundou as Irmãzinhas da Imaculada Conceição." },
    { slug: "carlo-acutis", name: "São Carlo Acutis", feast: { day: 12, month: 10 }, period: "1991–2006", martyr: false, tags: ["conhecido"], summary: "Jovem italiano que usou a internet para divulgar a Eucaristia; canonizado em 2025." },
    { slug: "jose", name: "São José", feast: { day: 19, month: 3 }, period: "séc. I", martyr: false, tags: ["conhecido", "impacto"], summary: "Esposo de Maria e pai adotivo de Jesus, padroeiro da Igreja universal.", href: "/celebracoes/sao-jose" },

    { slug: "estevao", name: "Santo Estêvão", feast: { day: 26, month: 12 }, period: "séc. I", martyr: true, tags: ["conhecido", "impacto"], summary: "Primeiro mártir cristão, apedrejado em Jerusalém." },
    { slug: "pedro", name: "São Pedro", feast: { day: 29, month: 6 }, period: "séc. I", martyr: true, tags: ["conhecido", "impacto"], summary: "Pescador da Galileia escolhido por Jesus, primeiro entre os apóstolos; morreu em Roma.", href: "/celebracoes/sao-pedro-e-sao-paulo" },
    { slug: "paulo", name: "São Paulo", feast: { day: 29, month: 6 }, period: "séc. I", martyr: true, tags: ["conhecido", "impacto"], summary: "Apóstolo dos povos e autor de cartas do Novo Testamento; morreu em Roma.", href: "/celebracoes/sao-pedro-e-sao-paulo" },
    { slug: "joao-batista", name: "São João Batista", feast: { day: 24, month: 6 }, period: "séc. I", martyr: true, tags: ["conhecido", "impacto"], summary: "Precursor de Jesus, que preparou o caminho e morreu por dizer a verdade.", href: "/celebracoes/natividade-de-sao-joao-batista" },
    { slug: "lourenco", name: "São Lourenço", feast: { day: 10, month: 8 }, period: "†258", martyr: true, tags: [], summary: "Diácono de Roma, martirizado no tempo do imperador Valeriano." },
    { slug: "ines", name: "Santa Inês", feast: { day: 21, month: 1 }, period: "séc. IV", martyr: true, tags: [], summary: "Jovem romana martirizada, venerada desde os primeiros séculos." },
    { slug: "luzia", name: "Santa Luzia", feast: { day: 13, month: 12 }, period: "†304", martyr: true, tags: ["conhecido"], summary: "Jovem mártir de Siracusa, na Sicília; venerada como protetora da visão." },
    { slug: "sebastiao", name: "São Sebastião", feast: { day: 20, month: 1 }, period: "séc. III", martyr: true, tags: ["conhecido"], summary: "Soldado romano mártir, padroeiro da cidade do Rio de Janeiro." },
    { slug: "cecilia", name: "Santa Cecília", feast: { day: 22, month: 11 }, period: "séc. II–III", martyr: true, tags: ["conhecido"], summary: "Mártir romana, padroeira dos músicos." },
    { slug: "tomas-more", name: "São Tomás More", feast: { day: 22, month: 6 }, period: "1478–1535", martyr: true, tags: [], summary: "Chanceler da Inglaterra, executado por não trair a própria consciência." },
    { slug: "carlos-lwanga", name: "São Carlos Lwanga e companheiros", feast: { day: 3, month: 6 }, period: "†1886", martyr: true, tags: [], summary: "Jovens católicos de Uganda mortos por manterem a fé." },
    { slug: "maximiliano-kolbe", name: "São Maximiliano Kolbe", feast: { day: 14, month: 8 }, period: "1894–1941", martyr: true, tags: ["conhecido"], summary: "Frade franciscano que deu a vida em Auschwitz no lugar de outro prisioneiro." },
    { slug: "edith-stein", name: "Santa Teresa Benedita da Cruz", feast: { day: 9, month: 8 }, period: "1891–1942", martyr: true, tags: [], summary: "Edith Stein, filósofa de origem judaica, carmelita, morta em Auschwitz." },
];

export const saintBySlug = (slug: string) => SAINTS.find((s) => s.slug === slug);

/** Próxima ocorrência da celebração do santo, a partir de `from` (data UTC, como todayInBrazil). */
export function nextFeast(saint: Saint, from: Date): Date {
    const y = from.getUTCFullYear();
    const thisYear = new Date(Date.UTC(y, saint.feast.month - 1, saint.feast.day));
    return diffDays(thisYear, from) >= 0 ? thisYear : new Date(Date.UTC(y + 1, saint.feast.month - 1, saint.feast.day));
}

export const TAG_LABELS: Record<SaintTag, string> = { conhecido: "Mais conhecido", impacto: "Grande impacto" };
