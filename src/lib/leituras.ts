/** Liturgia da Palavra dos domingos e festas (referências bíblicas).
 *  Guardamos só as citações e um resumo nosso; o texto completo está no link da "Palavra do dia".
 *  Para acrescentar uma celebração (ex.: Quaresma), inclua um item em CELEBRACOES
 *  e a regra da data em doAnoLiturgico(). */

export type Ciclo = "A" | "B" | "C";
export type Tempo = "advento" | "natal" | "quaresma" | "pascoa";
export const TEMPO_ROTULO: Record<Tempo, string> = { advento: "Advento", natal: "Natal", quaresma: "Quaresma", pascoa: "Páscoa" };
export type Cor = "roxo" | "rosa" | "branco" | "vermelho";

export type Leitura = {
    primeira: string;
    salmo: string;
    segunda: string;
    evangelho: string;
    tema: string;
};

export type Celebracao = {
    slug: string;
    nome: string;
    cor: Cor;
    /** rota do tempo litúrgico no site */
    tempo: Tempo;
    /** true: as leituras mudam em cada ano (A, B, C) */
    ciclico: boolean;
    intro: string;
    /** Só os anos já cadastrados; os demais aparecem como "em preparação". */
    leituras: Partial<Record<Ciclo, Leitura>>;
};

const igual = (l: Leitura): Record<Ciclo, Leitura> => ({ A: l, B: l, C: l });
const L = (primeira: string, salmo: string, segunda: string, evangelho: string, tema: string): Leitura => ({ primeira, salmo, segunda, evangelho, tema });

export const CELEBRACOES: Celebracao[] = [
    {
        slug: "1o-domingo-do-advento",
        nome: "1º Domingo do Advento",
        cor: "roxo",
        tempo: "advento",
        ciclico: true,
        intro: "Começa o ano litúrgico. A Igreja convida a vigiar e a esperar o Senhor que vem.",
        leituras: {
            A: { primeira: "Isaías 2,1-5", salmo: "Salmo 122", segunda: "Romanos 13,11-14a", evangelho: "Mateus 24,37-44", tema: "Vigiar e estar preparados: o Senhor vem na hora em que menos se espera." },
            B: { primeira: "Isaías 63,16b-17.19b; 64,2b-7", salmo: "Salmo 80", segunda: "1 Coríntios 1,3-9", evangelho: "Marcos 13,33-37", tema: "Vigiai! O dono da casa pode voltar a qualquer hora." },
            C: { primeira: "Jeremias 33,14-16", salmo: "Salmo 25", segunda: "1 Tessalonicenses 3,12–4,2", evangelho: "Lucas 21,25-28.34-36", tema: "Levantai a cabeça: a libertação se aproxima." },
        },
    },
    {
        slug: "2o-domingo-do-advento",
        nome: "2º Domingo do Advento",
        cor: "roxo",
        tempo: "advento",
        ciclico: true,
        intro: "João Batista, a “voz que clama no deserto”, aparece nos três anos para preparar o caminho do Senhor.",
        leituras: {
            A: { primeira: "Isaías 11,1-10", salmo: "Salmo 72", segunda: "Romanos 15,4-9", evangelho: "Mateus 3,1-12", tema: "João Batista pede conversão: preparai o caminho do Senhor." },
            B: { primeira: "Isaías 40,1-5.9-11", salmo: "Salmo 85", segunda: "2 Pedro 3,8-14", evangelho: "Marcos 1,1-8", tema: "Consolai o meu povo: uma voz clama no deserto." },
            C: { primeira: "Baruc 5,1-9", salmo: "Salmo 126", segunda: "Filipenses 1,4-6.8-11", evangelho: "Lucas 3,1-6", tema: "Toda carne verá a salvação de Deus: endireitai os caminhos." },
        },
    },
    {
        slug: "3o-domingo-do-advento",
        nome: "3º Domingo do Advento",
        cor: "rosa",
        tempo: "advento",
        ciclico: true,
        intro: "É o domingo da alegria (Gaudete), em que se pode usar a cor rosa: o Natal está próximo.",
        leituras: {
            A: { primeira: "Isaías 35,1-6a.10", salmo: "Salmo 146", segunda: "Tiago 5,7-10", evangelho: "Mateus 11,2-11", tema: "Os sinais do Reino mostram que Jesus é o esperado: tende paciência e alegria." },
            B: { primeira: "Isaías 61,1-2a.10-11", salmo: "Lucas 1,46-54 (Magnificat)", segunda: "1 Tessalonicenses 5,16-24", evangelho: "João 1,6-8.19-28", tema: "Alegrai-vos sempre: João dá testemunho da luz." },
            C: { primeira: "Sofonias 3,14-18a", salmo: "Isaías 12,2-6", segunda: "Filipenses 4,4-7", evangelho: "Lucas 3,10-18", tema: "Alegrai-vos no Senhor! E nós, o que devemos fazer? Partilha e justiça." },
        },
    },
    {
        slug: "4o-domingo-do-advento",
        nome: "4º Domingo do Advento",
        cor: "roxo",
        tempo: "advento",
        ciclico: true,
        intro: "Último domingo antes do Natal, com Maria e José no centro do anúncio.",
        leituras: {
            A: { primeira: "Isaías 7,10-14", salmo: "Salmo 24", segunda: "Romanos 1,1-7", evangelho: "Mateus 1,18-24", tema: "O anjo fala a José: Emanuel, Deus conosco." },
            B: { primeira: "2 Samuel 7,1-5.8b-12.14a.16", salmo: "Salmo 89", segunda: "Romanos 16,25-27", evangelho: "Lucas 1,26-38", tema: "O anúncio do anjo e o “sim” de Maria." },
            C: { primeira: "Miqueias 5,1-4a", salmo: "Salmo 80", segunda: "Hebreus 10,5-10", evangelho: "Lucas 1,39-45", tema: "Maria visita Isabel: bendita és tu entre as mulheres." },
        },
    },
    {
        slug: "imaculada-conceicao",
        nome: "Imaculada Conceição de Nossa Senhora",
        cor: "branco",
        tempo: "advento",
        ciclico: false,
        intro: "Solenidade de 8 de dezembro. Quando cai em domingo, o domingo do Advento tem preferência.",
        leituras: igual({ primeira: "Gênesis 3,9-15.20", salmo: "Salmo 98", segunda: "Efésios 1,3-6.11-12", evangelho: "Lucas 1,26-38", tema: "Maria, cheia de graça, é a primeira a acolher o plano de Deus." }),
    },
    {
        slug: "natal-do-senhor",
        nome: "Natal do Senhor (Missa do Dia)",
        cor: "branco",
        tempo: "natal",
        ciclico: false,
        intro: "Solenidade de 25 de dezembro. A Missa do Dia proclama o prólogo de João.",
        leituras: igual({ primeira: "Isaías 52,7-10", salmo: "Salmo 98", segunda: "Hebreus 1,1-6", evangelho: "João 1,1-18", tema: "O Verbo se fez carne e habitou entre nós." }),
    },
    {
        slug: "sagrada-familia",
        nome: "Sagrada Família: Jesus, Maria e José",
        cor: "branco",
        tempo: "natal",
        ciclico: true,
        intro: "Festa celebrada no domingo dentro da oitava do Natal (ou em 30 de dezembro, se o Natal cair em domingo).",
        leituras: {
            A: { primeira: "Eclesiástico 3,2-6.12-14", salmo: "Salmo 128", segunda: "Colossenses 3,12-21", evangelho: "Mateus 2,13-15.19-23", tema: "A família de Nazaré: fuga para o Egito e retorno." },
            B: { primeira: "Gênesis 15,1-6; 21,1-3", salmo: "Salmo 105", segunda: "Hebreus 11,8.11-12.17-19", evangelho: "Lucas 2,22-40", tema: "A apresentação no Templo: Simeão e Ana reconhecem o Messias." },
            C: { primeira: "1 Samuel 1,20-22.24-28", salmo: "Salmo 84", segunda: "1 João 3,1-2.21-24", evangelho: "Lucas 2,41-52", tema: "Jesus aos doze anos, no Templo, entre os doutores." },
        },
    },
    {
        slug: "maria-mae-de-deus",
        nome: "Santa Maria, Mãe de Deus",
        cor: "branco",
        tempo: "natal",
        ciclico: false,
        intro: "Solenidade de 1º de janeiro, também Dia Mundial da Paz.",
        leituras: igual({ primeira: "Números 6,22-27", salmo: "Salmo 67", segunda: "Gálatas 4,4-7", evangelho: "Lucas 2,16-21", tema: "Maria guardava tudo no coração; a bênção do Senhor traz a paz." }),
    },
    {
        slug: "epifania-do-senhor",
        nome: "Epifania do Senhor",
        cor: "branco",
        tempo: "natal",
        ciclico: false,
        intro: "No Brasil, é celebrada no domingo entre 2 e 8 de janeiro.",
        leituras: igual({ primeira: "Isaías 60,1-6", salmo: "Salmo 72", segunda: "Efésios 3,2-3a.5-6", evangelho: "Mateus 2,1-12", tema: "Os magos adoram o Menino: Cristo é luz para todos os povos." }),
    },
    {
        slug: "batismo-do-senhor",
        nome: "Batismo do Senhor",
        cor: "branco",
        tempo: "natal",
        ciclico: true,
        intro: "Encerra o Tempo do Natal e abre o Tempo Comum.",
        leituras: {
            A: { primeira: "Isaías 42,1-4.6-7", salmo: "Salmo 29", segunda: "Atos 10,34-38", evangelho: "Mateus 3,13-17", tema: "“Este é o meu Filho amado”: Jesus é batizado no Jordão." },
            B: { primeira: "Isaías 55,1-11", salmo: "Isaías 12,2-6", segunda: "1 João 5,1-9", evangelho: "Marcos 1,7-11", tema: "O Espírito desce sobre Jesus e a voz do Pai o proclama Filho amado." },
            C: { primeira: "Isaías 40,1-5.9-11", salmo: "Salmo 104", segunda: "Tito 2,11-14; 3,4-7", evangelho: "Lucas 3,15-16.21-22", tema: "Jesus reza depois do batismo e o céu se abre." },
        },
    },
    /* ---------- Quaresma ---------- */
    {
        slug: "quarta-feira-de-cinzas", nome: "Quarta-feira de Cinzas", cor: "roxo", tempo: "quaresma", ciclico: false,
        intro: "Abre a Quaresma, tempo de quarenta dias de conversão, com esmola, oração e jejum.",
        leituras: igual(L("Joel 2,12-18", "Salmo 51", "2 Coríntios 5,20–6,2", "Mateus 6,1-6.16-18", "Convertei-vos de todo o coração: esmola, oração e jejum, vividos em segredo.")),
    },
    {
        slug: "1o-domingo-da-quaresma", nome: "1º Domingo da Quaresma", cor: "roxo", tempo: "quaresma", ciclico: true,
        intro: "Todos os anos o Evangelho nos leva ao deserto, onde Jesus é tentado.",
        leituras: {
            B: L("Gênesis 9,8-15", "Salmo 25", "1 Pedro 3,18-22", "Marcos 1,12-15", "No deserto, Jesus é tentado e começa a anunciar a conversão e o Evangelho."),
            C: L("Deuteronômio 26,4-10", "Salmo 91", "Romanos 10,8-13", "Lucas 4,1-13", "Jesus vence as tentações no deserto: a Palavra é a nossa defesa."),
        },
    },
    {
        slug: "2o-domingo-da-quaresma", nome: "2º Domingo da Quaresma", cor: "roxo", tempo: "quaresma", ciclico: true,
        intro: "O segundo domingo apresenta a Transfiguração, que anuncia a glória depois da cruz.",
        leituras: {
            B: L("Gênesis 22,1-2.9a.10-13.15-18", "Salmo 116", "Romanos 8,31b-34", "Marcos 9,2-10", "Na Transfiguração, o Pai diz: “Este é o meu Filho amado; escutai-o”."),
        },
    },
    {
        slug: "3o-domingo-da-quaresma", nome: "3º Domingo da Quaresma", cor: "roxo", tempo: "quaresma", ciclico: true,
        intro: "Jesus é apresentado como o novo Templo, e a Quaresma pede um coração purificado.",
        leituras: {
            B: L("Êxodo 20,1-17", "Salmo 19", "1 Coríntios 1,22-25", "João 2,13-25", "Jesus purifica o Templo e anuncia o templo do seu corpo."),
        },
    },
    {
        slug: "4o-domingo-da-quaresma", nome: "4º Domingo da Quaresma", cor: "rosa", tempo: "quaresma", ciclico: true,
        intro: "Domingo Laetare (“alegrai-vos”), em que se pode usar a cor rosa: a Páscoa está próxima.",
        leituras: {
            B: L("2 Crônicas 36,14-16.19-23", "Salmo 137", "Efésios 2,4-10", "João 3,14-21", "“Deus amou tanto o mundo”: a cruz é o sinal do amor que salva."),
        },
    },
    {
        slug: "5o-domingo-da-quaresma", nome: "5º Domingo da Quaresma", cor: "roxo", tempo: "quaresma", ciclico: true,
        intro: "Último domingo antes da Semana Santa, com o olhar voltado para a hora de Jesus.",
        leituras: {
            B: L("Jeremias 31,31-34", "Salmo 51", "Hebreus 5,7-9", "João 12,20-33", "O grão de trigo que morre na terra dá muito fruto."),
        },
    },
    /* ---------- Semana Santa e Páscoa ---------- */
    {
        slug: "domingo-de-ramos", nome: "Domingo de Ramos da Paixão do Senhor", cor: "vermelho", tempo: "quaresma", ciclico: true,
        intro: "Abre a Semana Santa: a entrada em Jerusalém e a proclamação da Paixão.",
        leituras: {
            A: L("Isaías 50,4-7", "Salmo 22", "Filipenses 2,6-11", "Mateus 26,14–27,66 (ou 27,11-54)", "Aclamado com ramos, Jesus caminha para a cruz."),
            B: L("Isaías 50,4-7", "Salmo 22", "Filipenses 2,6-11", "Marcos 14,1–15,47 (ou 15,1-39)", "Aclamado com ramos, Jesus caminha para a cruz."),
        },
    },
    {
        slug: "quinta-feira-santa", nome: "Quinta-feira Santa: Ceia do Senhor", cor: "branco", tempo: "quaresma", ciclico: false,
        intro: "Missa da Ceia do Senhor, com o lava-pés e a lembrança da instituição da Eucaristia.",
        leituras: igual(L("Êxodo 12,1-8.11-14", "Salmo 116", "1 Coríntios 11,23-26", "João 13,1-15", "Jesus lava os pés dos discípulos e deixa o mandamento do serviço.")),
    },
    {
        slug: "sexta-feira-santa", nome: "Sexta-feira Santa: Paixão do Senhor", cor: "vermelho", tempo: "quaresma", ciclico: false,
        intro: "Dia de jejum e silêncio, com a proclamação da Paixão e a adoração da cruz.",
        leituras: igual(L("Isaías 52,13–53,12", "Salmo 31", "Hebreus 4,14-16; 5,7-9", "João 18,1–19,42", "A cruz de Cristo é adorada como sinal de amor e de vitória.")),
    },
    {
        slug: "domingo-de-pascoa", nome: "Domingo de Páscoa da Ressurreição do Senhor", cor: "branco", tempo: "pascoa", ciclico: false,
        intro: "A maior festa do ano litúrgico. Esta é a Missa do Dia; a Vigília Pascal tem leituras próprias.",
        leituras: igual(L("Atos 10,34a.37-43", "Salmo 118", "Colossenses 3,1-4", "João 20,1-9", "Ressuscitou! O túmulo vazio e a fé dos discípulos.")),
    },
    {
        slug: "2o-domingo-da-pascoa", nome: "2º Domingo da Páscoa (Divina Misericórdia)", cor: "branco", tempo: "pascoa", ciclico: true,
        intro: "Oitava da Páscoa: o Ressuscitado aparece aos discípulos e a Tomé.",
        leituras: {
            B: L("Atos 4,32-35", "Salmo 118", "1 João 5,1-6", "João 20,19-31", "“Meu Senhor e meu Deus!”: a paz e a fé na presença do Ressuscitado."),
        },
    },
    {
        slug: "3o-domingo-da-pascoa", nome: "3º Domingo da Páscoa", cor: "branco", tempo: "pascoa", ciclico: true,
        intro: "O Ressuscitado se manifesta aos que o reconhecem na Palavra e na partilha.",
        leituras: {
            B: L("Atos 3,13-15.17-19", "Salmo 4", "1 João 2,1-5a", "Lucas 24,35-48", "Jesus abre a mente dos discípulos para compreender as Escrituras."),
        },
    },
    {
        slug: "4o-domingo-da-pascoa", nome: "4º Domingo da Páscoa (Bom Pastor)", cor: "branco", tempo: "pascoa", ciclico: true,
        intro: "Domingo do Bom Pastor, quando a Igreja reza pelas vocações.",
        leituras: {
            B: L("Atos 4,8-12", "Salmo 118", "1 João 3,1-2", "João 10,11-18", "“Eu sou o Bom Pastor”: o pastor dá a vida pelas ovelhas."),
        },
    },
    {
        slug: "5o-domingo-da-pascoa", nome: "5º Domingo da Páscoa", cor: "branco", tempo: "pascoa", ciclico: true,
        intro: "Jesus pede aos discípulos que permaneçam unidos a ele.",
        leituras: {
            B: L("Atos 9,26-31", "Salmo 22", "1 João 3,18-24", "João 15,1-8", "Eu sou a videira, vós os ramos: quem permanece em mim dá muito fruto."),
        },
    },
    {
        slug: "6o-domingo-da-pascoa", nome: "6º Domingo da Páscoa", cor: "branco", tempo: "pascoa", ciclico: true,
        intro: "O mandamento do amor ocupa o centro da Palavra deste domingo.",
        leituras: {
            B: L("Atos 10,25-26.34-35.44-48", "Salmo 98", "1 João 4,7-10", "João 15,9-17", "“Amai-vos uns aos outros”: já não servos, mas amigos."),
        },
    },
    {
        slug: "ascensao-do-senhor", nome: "Ascensão do Senhor", cor: "branco", tempo: "pascoa", ciclico: true,
        intro: "No Brasil, é celebrada no domingo (7º da Páscoa), quarenta dias depois da Ressurreição, contando-se a partir do domingo de Páscoa.",
        leituras: {
            B: L("Atos 1,1-11", "Salmo 47", "Efésios 1,17-23", "Marcos 16,15-20", "Jesus sobe ao céu e envia a Igreja a anunciar o Evangelho a toda criatura."),
        },
    },
    {
        slug: "pentecostes", nome: "Domingo de Pentecostes", cor: "vermelho", tempo: "pascoa", ciclico: true,
        intro: "Encerra o Tempo Pascal: o Espírito Santo é derramado sobre a Igreja.",
        leituras: {
            B: L("Atos 2,1-11", "Salmo 104", "Gálatas 5,16-25", "João 15,26-27; 16,12-15", "O Espírito vem sobre os discípulos e a Igreja fala a todos os povos."),
        },
    },
];

export const bySlug = (slug: string) => CELEBRACOES.find((c) => c.slug === slug);

/* ---------------- calendário ---------------- */

const DIA = 86_400_000;
const utc = (y: number, m: number, d: number) => new Date(Date.UTC(y, m, d));
const add = (d: Date, n: number) => new Date(d.getTime() + n * DIA);
export const isoDe = (d: Date) => d.toISOString().slice(0, 10);
const parse = (iso: string) => {
    const [y, m, d] = iso.split("-").map(Number);
    return utc(y, m - 1, d);
};

/** Data de hoje no horário de Fortaleza/Recife (AAAA-MM-DD). */
export function hojeISO(now: Date = new Date()): string {
    return now.toLocaleDateString("sv-SE", { timeZone: "America/Fortaleza" });
}

/** 1º Domingo do Advento do ano civil y: 4 domingos antes do Natal. */
export function advento1(y: number): Date {
    const natal = utc(y, 11, 25);
    const dow = natal.getUTCDay();
    const quarto = add(natal, dow === 0 ? -7 : -dow);
    return add(quarto, -21);
}

/** Ciclo do ano litúrgico que começa no Advento do ano civil Y. (2025 → A, 2026 → B, 2027 → C) */
export function cicloDe(Y: number): Ciclo {
    const r = Y % 3;
    return r === 0 ? "A" : r === 1 ? "B" : "C";
}

export type Ocorrencia = { data: string; slug: string; ciclo: Ciclo; anoLit: number };

function domingoEntre(y: number, m: number, de: number, ate: number): Date | null {
    for (let d = de; d <= ate; d++) {
        const dt = utc(y, m, d);
        if (dt.getUTCDay() === 0) return dt;
    }
    return null;
}

/** Celebrações com leituras cadastradas no ano litúrgico que começa no Advento de Y. */
function doAnoLiturgico(Y: number): Ocorrencia[] {
    const ciclo = cicloDe(Y);
    const out: Ocorrencia[] = [];
    // Só entram as celebrações cujas leituras daquele ano (A, B ou C) já estão cadastradas.
    const push = (d: Date, slug: string) => {
        if (bySlug(slug)?.leituras[ciclo]) out.push({ data: isoDe(d), slug, ciclo, anoLit: Y });
    };

    const a1 = advento1(Y);
    ["1o-domingo-do-advento", "2o-domingo-do-advento", "3o-domingo-do-advento", "4o-domingo-do-advento"].forEach(
        (slug, i) => push(add(a1, 7 * i), slug),
    );

    // 8/12: se cair em domingo, vale o domingo do Advento (norma universal; a transferência não é listada aqui).
    const d8 = utc(Y, 11, 8);
    if (d8.getUTCDay() !== 0) push(d8, "imaculada-conceicao");

    push(utc(Y, 11, 25), "natal-do-senhor");

    const sf = domingoEntre(Y, 11, 26, 31);
    push(sf ?? utc(Y, 11, 30), "sagrada-familia");

    push(utc(Y + 1, 0, 1), "maria-mae-de-deus");

    const ep = domingoEntre(Y + 1, 0, 2, 8)!;
    push(ep, "epifania-do-senhor");
    // Batismo: domingo seguinte; se a Epifania cair em 7 ou 8/1, é a segunda-feira seguinte.
    push(ep.getUTCDate() >= 7 ? add(ep, 1) : add(ep, 7), "batismo-do-senhor");

    // Quaresma, Semana Santa e Páscoa (no ano civil seguinte)
    const P = pascoa(Y + 1);
    push(add(P, -46), "quarta-feira-de-cinzas");
    for (let i = 0; i < 5; i++) push(add(P, -42 + 7 * i), `${i + 1}o-domingo-da-quaresma`);
    push(add(P, -7), "domingo-de-ramos");
    push(add(P, -3), "quinta-feira-santa");
    push(add(P, -2), "sexta-feira-santa");
    push(P, "domingo-de-pascoa");
    for (let n = 2; n <= 6; n++) push(add(P, 7 * (n - 1)), `${n}o-domingo-da-pascoa`);
    push(add(P, 42), "ascensao-do-senhor");
    push(add(P, 49), "pentecostes");

    return out;
}

/** Domingo de Páscoa (calendário gregoriano). */
export function pascoa(y: number): Date {
    const a = y % 19, b = Math.floor(y / 100), c = y % 100;
    const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const mes = Math.floor((h + l - 7 * m + 114) / 31);
    const dia = ((h + l - 7 * m + 114) % 31) + 1;
    return utc(y, mes - 1, dia);
}

const cache = new Map<number, Ocorrencia[]>();
function ano(Y: number) {
    let v = cache.get(Y);
    if (!v) {
        v = doAnoLiturgico(Y);
        cache.set(Y, v);
    }
    return v;
}

export function ocorrenciaNoDia(iso: string): Ocorrencia | undefined {
    const N = Number(iso.slice(0, 4));
    return [...ano(N - 1), ...ano(N)].find((o) => o.data === iso);
}

/** Próximas celebrações a partir de iso (inclusive, se incluirHoje). */
export function proximas(iso: string, n: number, incluirHoje = true): Ocorrencia[] {
    const N = Number(iso.slice(0, 4));
    return [...ano(N - 1), ...ano(N), ...ano(N + 1), ...ano(N + 2)]
        .filter((o) => (incluirHoje ? o.data >= iso : o.data > iso))
        .sort((a, b) => a.data.localeCompare(b.data))
        .slice(0, n);
}

/** Próximas datas de uma celebração específica. */
export function proximasDe(slug: string, iso: string, n: number): Ocorrencia[] {
    const N = Number(iso.slice(0, 4));
    return [...ano(N - 1), ...ano(N), ...ano(N + 1), ...ano(N + 2), ...ano(N + 3)]
        .filter((o) => o.slug === slug && o.data >= iso)
        .sort((a, b) => a.data.localeCompare(b.data))
        .slice(0, n);
}

export function cicloAtual(iso: string) {
    const y = Number(iso.slice(0, 4));
    const Y = iso >= isoDe(advento1(y)) ? y : y - 1;
    return { ciclo: cicloDe(Y), anoLit: Y, inicio: isoDe(advento1(Y)), fim: isoDe(add(advento1(Y + 1), -1)) };
}

/* ---------------- apresentação ---------------- */

export function dataExtensa(iso: string): string {
    return parse(iso).toLocaleDateString("pt-BR", {
        weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
    });
}

export function dataCurta(iso: string): string {
    return parse(iso).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "UTC" });
}

export function diasEntre(deIso: string, paraIso: string): number {
    return Math.round((parse(paraIso).getTime() - parse(deIso).getTime()) / DIA);
}

/** Texto completo no Vatican News ("Palavra do dia"), por data. */
export function linkPalavraDoDia(iso: string): string {
    const [y, m, d] = iso.split("-");
    return `https://www.vaticannews.va/pt/palavra-do-dia/${y}/${m}/${d}.html`;
}

export const COR_ROTULO: Record<Cor, string> = { roxo: "Roxo", rosa: "Rosa", branco: "Branco", vermelho: "Vermelho" };
export const COR_ESTILO: Record<Cor, { bar: string; chip: string }> = {
    roxo: { bar: "bg-violet-700", chip: "bg-violet-100 text-violet-900" },
    rosa: { bar: "bg-pink-500", chip: "bg-pink-100 text-pink-900" },
    branco: { bar: "bg-amber-200", chip: "bg-stone-100 text-stone-800 ring-1 ring-stone-300" },
    vermelho: { bar: "bg-red-700", chip: "bg-red-100 text-red-900" },
};
