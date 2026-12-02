/**
 * Calendário litúrgico (Rito Romano, com as transferências usadas no Brasil).
 * Todas as datas são tratadas como meia-noite em UTC para evitar erros de fuso.
 */

export type SeasonKey = "advento" | "natal" | "quaresma" | "pascoa" | "tempo-comum";
export type LiturgicalColor = "roxo" | "branco" | "verde" | "vermelho" | "rosa";

export interface Season {
    key: SeasonKey;
    label: string;
    /** Ex.: "no Advento", "na Quaresma" */
    inSeason: string;
    /** Ex.: "do Advento", "da Quaresma" */
    ofSeason: string;
    color: LiturgicalColor;
}

export const SEASONS: Record<SeasonKey, Season> = {
    advento: { key: "advento", label: "Advento", inSeason: "no Advento", ofSeason: "do Advento", color: "roxo" },
    natal: { key: "natal", label: "Natal", inSeason: "no Natal", ofSeason: "do Natal", color: "branco" },
    quaresma: { key: "quaresma", label: "Quaresma", inSeason: "na Quaresma", ofSeason: "da Quaresma", color: "roxo" },
    pascoa: { key: "pascoa", label: "Páscoa", inSeason: "no Tempo Pascal", ofSeason: "da Páscoa", color: "branco" },
    "tempo-comum": { key: "tempo-comum", label: "Tempo Comum", inSeason: "no Tempo Comum", ofSeason: "do Tempo Comum", color: "verde" },
};

/** deep: fundo escuro | accent: destaque sobre o escuro | strong: texto sobre claro | soft: fundo claro */
export const COLORS: Record<LiturgicalColor, { deep: string; accent: string; strong: string; soft: string }> = {
    roxo: { deep: "#2b1745", accent: "#c3a6f2", strong: "#533284", soft: "#f2ecfa" },
    branco: { deep: "#4a3308", accent: "#f7d77c", strong: "#7a5608", soft: "#fcf5e0" },
    verde: { deep: "#0f3526", accent: "#8fd6ac", strong: "#1f6143", soft: "#e9f4ed" },
    vermelho: { deep: "#521016", accent: "#ffaaa5", strong: "#9b1c25", soft: "#fcecec" },
    rosa: { deep: "#62213f", accent: "#ffbdd6", strong: "#9d3564", soft: "#fcecf3" },
};

const DAY = 86_400_000;

const utc = (y: number, m: number, d: number) => new Date(Date.UTC(y, m - 1, d));
const addDays = (date: Date, n: number) => new Date(date.getTime() + n * DAY);
export const diffDays = (a: Date, b: Date) => Math.round((a.getTime() - b.getTime()) / DAY);
const sameDay = (a: Date, b: Date) => a.getTime() === b.getTime();
const sundayOnOrAfter = (date: Date) => addDays(date, (7 - date.getUTCDay()) % 7);

/** Data de hoje no horário de Brasília/Fortaleza, independentemente do servidor. */
export function todayInBrazil(now: Date = new Date()): Date {
    const iso = new Intl.DateTimeFormat("en-CA", {
        timeZone: "America/Fortaleza",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    }).format(now);
    const [y, m, d] = iso.split("-").map(Number);
    return utc(y, m, d);
}

/** Domingo de Páscoa (algoritmo de Meeus/Jones/Butcher). */
export function easter(year: number): Date {
    const a = year % 19;
    const b = Math.floor(year / 100);
    const c = year % 100;
    const d = Math.floor(b / 4);
    const e = b % 4;
    const f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4);
    const k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const month = Math.floor((h + l - 7 * m + 114) / 31);
    const day = ((h + l - 7 * m + 114) % 31) + 1;
    return utc(year, month, day);
}

export function firstAdventSunday(year: number): Date {
    const christmas = utc(year, 12, 25);
    const back = christmas.getUTCDay() || 7;
    return addDays(christmas, -back - 21);
}

/** No Brasil a Epifania é celebrada no domingo entre 2 e 8 de janeiro. */
const epiphany = (year: number) => sundayOnOrAfter(utc(year, 1, 2));

function baptism(year: number): Date {
    const e = epiphany(year);
    return addDays(e, e.getUTCDate() >= 7 ? 1 : 7);
}

/** Ano litúrgico: o de 2027, por exemplo, começa no Advento de 2026. */
export function liturgicalYear(date: Date): number {
    const y = date.getUTCFullYear();
    return date >= firstAdventSunday(y) ? y + 1 : y;
}

export const sundayCycle = (date: Date) => (["C", "A", "B"] as const)[liturgicalYear(date) % 3];

export interface Segment {
    season: SeasonKey;
    start: Date;
    /** último dia, incluído */
    end: Date;
}

export function yearSegments(date: Date): Segment[] {
    const ly = liturgicalYear(date);
    const pascha = easter(ly);
    const ash = addDays(pascha, -46);
    const pentecost = addDays(pascha, 49);
    const christmas = utc(ly - 1, 12, 25);
    const bap = baptism(ly);

    return [
        { season: "advento", start: firstAdventSunday(ly - 1), end: addDays(christmas, -1) },
        { season: "natal", start: christmas, end: bap },
        { season: "tempo-comum", start: addDays(bap, 1), end: addDays(ash, -1) },
        { season: "quaresma", start: ash, end: addDays(pascha, -1) },
        { season: "pascoa", start: pascha, end: pentecost },
        { season: "tempo-comum", start: addDays(pentecost, 1), end: addDays(firstAdventSunday(ly), -1) },
    ];
}

export function currentSegment(date: Date): Segment {
    return yearSegments(date).find((s) => date >= s.start && date <= s.end)!;
}

export interface Celebration {
    date: Date;
    name: string;
    /** página do site mais relacionada */
    href: string;
    color: LiturgicalColor;
}

function celebrationsOfYear(y: number): Celebration[] {
    const p = easter(y);
    const adv = firstAdventSunday(y);
    const christmas = utc(y, 12, 25);

    const c = (date: Date, name: string, href: string, color: LiturgicalColor): Celebration => ({ date, name, href, color });

    // Sagrada Família: domingo entre 26 e 31/12; se não houver, 30/12.
    const familySunday = sundayOnOrAfter(utc(y, 12, 26));
    const holyFamily = familySunday.getUTCFullYear() === y ? familySunday : utc(y, 12, 30);

    let saints = sundayOnOrAfter(utc(y, 11, 1));
    if (saints.getUTCDate() === 2) saints = utc(y, 11, 1);

    // Imaculada Conceição: se cair em domingo do Advento, passa para o dia 9.
    const immaculate = utc(y, 12, utc(y, 12, 8).getUTCDay() === 0 ? 9 : 8);

    // São José e Anunciação caem na Quaresma e podem ser transferidos.
    const inLent = (d: Date) => d >= addDays(p, -46) && d < addDays(p, -7);
    let joseph = utc(y, 3, 19);
    if (joseph >= addDays(p, -7) && joseph < p) joseph = addDays(p, -8); // Semana Santa: antecipa para o sábado anterior
    else if (joseph.getUTCDay() === 0 && inLent(joseph)) joseph = addDays(joseph, 1); // domingo da Quaresma: segunda-feira
    let annunciation = utc(y, 3, 25);
    if (annunciation >= addDays(p, -7) && annunciation <= addDays(p, 7)) annunciation = addDays(p, 8); // Semana Santa e oitava: segunda após a oitava
    else if (annunciation.getUTCDay() === 0 && inLent(annunciation)) annunciation = addDays(annunciation, 1);

    return [
        c(utc(y, 1, 1), "Santa Maria, Mãe de Deus", "/celebracoes/santa-maria-mae-de-deus", "branco"),
        c(epiphany(y), "Epifania do Senhor", "/formacao-liturgica/dia-de-reis", "branco"),
        c(baptism(y), "Batismo do Senhor", "/natal", "branco"),
        c(utc(y, 2, 2), "Apresentação do Senhor", "/natal", "branco"),
        c(joseph, "São José, Esposo de Maria", "/celebracoes/sao-jose", "branco"),
        c(annunciation, "Anunciação do Senhor", "/celebracoes/anunciacao-do-senhor", "branco"),
        c(addDays(p, -46), "Quarta-feira de Cinzas", "/quaresma", "roxo"),
        c(addDays(p, -21), "4º Domingo da Quaresma (Laetare)", "/quaresma", "rosa"),
        c(addDays(p, -7), "Domingo de Ramos", "/quaresma", "vermelho"),
        c(addDays(p, -3), "Quinta-feira Santa", "/quaresma", "branco"),
        c(addDays(p, -2), "Sexta-feira da Paixão", "/quaresma", "vermelho"),
        c(p, "Domingo de Páscoa", "/celebracoes/domingo-de-pascoa", "branco"),
        c(addDays(p, 42), "Ascensão do Senhor", "/celebracoes/ascensao-do-senhor", "branco"),
        c(addDays(p, 49), "Pentecostes", "/celebracoes/pentecostes", "vermelho"),
        c(addDays(p, 56), "Santíssima Trindade", "/celebracoes/santissima-trindade", "branco"),
        c(addDays(p, 68), "Sagrado Coração de Jesus", "/celebracoes/sagrado-coracao-de-jesus", "branco"),
        c(addDays(p, 60), "Corpus Christi", "/celebracoes/corpus-christi", "branco"),
        c(utc(y, 6, 24), "Natividade de São João Batista", "/celebracoes/natividade-de-sao-joao-batista", "branco"),
        c(sundayOnOrAfter(utc(y, 6, 28)), "São Pedro e São Paulo", "/celebracoes/sao-pedro-e-sao-paulo", "vermelho"),
        c(utc(y, 8, 6), "Transfiguração do Senhor", "/tempo-comum", "branco"),
        c(sundayOnOrAfter(utc(y, 8, 15)), "Assunção de Nossa Senhora", "/celebracoes/assuncao-de-nossa-senhora", "branco"),
        c(utc(y, 9, 14), "Exaltação da Santa Cruz", "/tempo-comum", "vermelho"),
        c(utc(y, 10, 12), "Nossa Senhora Aparecida", "/celebracoes/nossa-senhora-aparecida", "branco"),
        c(saints, "Todos os Santos", "/celebracoes/todos-os-santos", "branco"),
        c(utc(y, 11, 2), "Comemoração dos Fiéis Defuntos", "/tempo-comum", "roxo"),
        c(utc(y, 11, 9), "Dedicação da Basílica do Latrão", "/tempo-comum", "branco"),
        c(addDays(adv, -7), "Cristo Rei do Universo", "/celebracoes/cristo-rei-do-universo", "branco"),
        c(immaculate, "Imaculada Conceição", "/celebracoes/imaculada-conceicao", "branco"),
        // Em domingo, prevalece o domingo do Advento.
        ...(utc(y, 12, 12).getUTCDay() === 0 ? [] : [c(utc(y, 12, 12), "Nossa Senhora de Guadalupe", "/celebracoes/nossa-senhora-de-guadalupe", "branco")]),
        c(addDays(adv, 14), "3º Domingo do Advento (Gaudete)", "/celebracoes/gaudete", "rosa"),
        c(christmas, "Natal do Senhor", "/celebracoes/natal-do-senhor", "branco"),
        c(holyFamily, "Sagrada Família", "/celebracoes/sagrada-familia", "branco"),
    ];
}

export function upcomingCelebrations(date: Date, count = 4): Celebration[] {
    const y = date.getUTCFullYear();
    return [...celebrationsOfYear(y), ...celebrationsOfYear(y + 1)]
        .filter((c) => c.date >= date)
        .sort((a, b) => a.date.getTime() - b.date.getTime())
        .slice(0, count);
}

/** Próxima data (a partir de `from`) de uma celebração do calendário, pelo nome. */
export const nextCelebration = (name: string, from: Date) =>
    upcomingCelebrations(from, 100).find((c) => c.name === name);

export const celebrationOn = (date: Date) =>
    celebrationsOfYear(date.getUTCFullYear()).find((c) => sameDay(c.date, date));

/** Próximo domingo (ou o próprio dia, se hoje for domingo) e seu nome. */
export function nextSunday(date: Date): { date: Date; name: string } {
    const sunday = sundayOnOrAfter(date);
    const special = celebrationOn(sunday);
    if (special) return { date: sunday, name: special.name };

    const { season, start } = currentSegment(sunday);
    const ly = liturgicalYear(sunday);
    const p = easter(ly);
    let name = "Domingo do Tempo do Natal";

    if (season === "advento") {
        name = `${diffDays(sunday, start) / 7 + 1}º Domingo do Advento`;
    } else if (season === "quaresma") {
        name = `${diffDays(sunday, addDays(p, -42)) / 7 + 1}º Domingo da Quaresma`;
    } else if (season === "pascoa") {
        name = `${diffDays(sunday, p) / 7 + 1}º Domingo da Páscoa`;
    } else if (season === "tempo-comum") {
        const n =
            sunday < p
                ? Math.ceil(diffDays(sunday, baptism(ly)) / 7) + 1
                : 34 - diffDays(addDays(firstAdventSunday(ly), -7), sunday) / 7;
        name = `${n}º Domingo do Tempo Comum`;
    }

    return { date: sunday, name };
}

/** Cor do dia: a da celebração, quando houver, ou a do tempo litúrgico. */
export function colorOfDay(date: Date): LiturgicalColor {
    return celebrationOn(date)?.color ?? SEASONS[currentSegment(date).season].color;
}

const MYSTERIES = {
    gozosos: {
        name: "Mistérios Gozosos",
        list: ["A Anunciação do Anjo a Maria", "A Visitação a Isabel", "O Nascimento de Jesus", "A Apresentação no Templo", "O Menino Jesus encontrado no Templo"],
    },
    luminosos: {
        name: "Mistérios Luminosos",
        list: ["O Batismo de Jesus", "As Bodas de Caná", "O anúncio do Reino de Deus", "A Transfiguração", "A instituição da Eucaristia"],
    },
    dolorosos: {
        name: "Mistérios Dolorosos",
        list: ["A agonia no Horto", "A flagelação", "A coroação de espinhos", "Jesus carrega a cruz", "A crucifixão e morte"],
    },
    gloriosos: {
        name: "Mistérios Gloriosos",
        list: ["A Ressurreição", "A Ascensão", "A vinda do Espírito Santo", "A Assunção de Maria", "A coroação de Maria no Céu"],
    },
};

export function mysteriesOfDay(date: Date) {
    // domingo ... sábado
    const byWeekday = ["gloriosos", "gozosos", "dolorosos", "gloriosos", "luminosos", "dolorosos", "gozosos"] as const;
    return MYSTERIES[byWeekday[date.getUTCDay()]];
}

export const formatDate = (date: Date, options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("pt-BR", { timeZone: "UTC", ...options }).format(date);

export const isoDate = (date: Date) => date.toISOString().slice(0, 10);
