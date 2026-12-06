/** Agenda do Ministério de Música da JSM.
 *  Para incluir um compromisso, acrescente um objeto em AGENDA.
 *  O status (hoje / próximo / concluído) é calculado pela data. */

export type Compromisso = {
    id: string;
    titulo: string;
    /** AAAA-MM-DD (horário de Fortaleza/Recife) */
    data: string;
    /** HH:MM */
    hora: string;
    duracaoMin: number;
    local: string;
    detalhe?: string;
    /** PDF com as letras; só aparece como link no dia da celebração. */
    material?: { href: string; rotulo: string };
};

export const AGENDA: Compromisso[] = [
    {
        id: "santa-luzia-2026-dia-2",
        titulo: "Festa de Santa Luzia — 2º dia",
        data: "2026-12-06",
        hora: "19:00",
        duracaoMin: 120,
        local: "Ribeirão — PE",
        detalhe: "A JSM canta na celebração do segundo dia da festa da padroeira.",
        material: {
            href: "/materiais/jsm-santa-luzia-2-dia.pdf",
            rotulo: "Abrir as letras em PDF",
        },
    },
    {
        id: "santa-luzia-2026-missa-solene",
        titulo: "Missa solene — encerramento da Festa de Santa Luzia",
        data: "2026-12-13",
        hora: "10:00",
        duracaoMin: 120,
        local: "Ribeirão — PE",
        detalhe:
            "Missa solene presidida por Dom Fernando Barbosa, bispo da Diocese de Palmares, no último dia da festa.",
    },
];

/* ---------- datas (fuso fixo de Fortaleza/Recife, UTC−3) ---------- */

export const TZ = "America/Fortaleza";

export function hojeBR(now: Date): string {
    return now.toLocaleDateString("sv-SE", { timeZone: TZ }); // AAAA-MM-DD
}

export function inicio(c: Compromisso): Date {
    return new Date(`${c.data}T${c.hora}:00-03:00`);
}

export function fim(c: Compromisso): Date {
    return new Date(inicio(c).getTime() + c.duracaoMin * 60_000);
}

export type Estado = "hoje" | "futuro" | "passado";

export function estado(c: Compromisso, now: Date): Estado {
    if (now >= fim(c)) return "passado";
    return hojeBR(now) === c.data ? "hoje" : "futuro";
}

export function diasAte(c: Compromisso, now: Date): number {
    const a = Date.parse(`${hojeBR(now)}T00:00:00Z`);
    const b = Date.parse(`${c.data}T00:00:00Z`);
    return Math.round((b - a) / 86_400_000);
}

export function dataExtensa(c: Compromisso): string {
    return new Date(`${c.data}T12:00:00Z`).toLocaleDateString("pt-BR", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
    });
}

export function horaCurta(c: Compromisso): string {
    const [h, m] = c.hora.split(":");
    return m === "00" ? `${Number(h)}h` : `${Number(h)}h${m}`;
}

export function linkGoogleAgenda(c: Compromisso): string {
    const f = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    const p = new URLSearchParams({
        action: "TEMPLATE",
        text: `JSM — ${c.titulo}`,
        dates: `${f(inicio(c))}/${f(fim(c))}`,
        location: c.local,
        details: c.detalhe ?? "",
    });
    return `https://calendar.google.com/calendar/render?${p.toString()}`;
}

export function quando(c: Compromisso, now: Date): string {
    const d = diasAte(c, now);
    if (d === 0) return "Hoje";
    if (d === 1) return "Amanhã";
    return `Em ${d} dias`;
}
