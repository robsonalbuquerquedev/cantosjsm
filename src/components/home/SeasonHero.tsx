import Link from "next/link";
import {
    COLORS,
    SEASONS,
    colorOfDay,
    currentSegment,
    diffDays,
    formatDate,
    isoDate,
    nextSunday,
    sundayCycle,
    upcomingCelebrations,
    yearSegments,
} from "@/lib/liturgia";

const title = "font-[family-name:var(--font-titulo)]";

export default function SeasonHero({ today }: { today: Date }) {
    const segment = currentSegment(today);
    const season = SEASONS[segment.season];
    const color = COLORS[colorOfDay(today)];
    const sunday = nextSunday(today);
    const dayMonth = { day: "numeric", month: "long" } as const;
    const short = { day: "2-digit", month: "2-digit" } as const;

    return (
        <section
            aria-labelledby="titulo-inicio"
            className="rounded-3xl px-5 py-8 text-white md:px-12 md:py-12"
            style={{ backgroundColor: color.deep }}
        >
            <div className="grid gap-10 md:grid-cols-[1.35fr_1fr] md:items-end">
                <div>
                    <h1 id="titulo-inicio" className={`${title} text-5xl font-bold leading-[1.02] md:text-7xl`}>
                        Cantos para a Missa {season.inSeason}
                    </h1>

                    <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">
                        O próximo domingo, <time dateTime={isoDate(sunday.date)}>{formatDate(sunday.date, dayMonth)}</time>, é o{" "}
                        <strong className="font-semibold text-white">{sunday.name}</strong> (Ano {sundayCycle(sunday.date)}).
                        Escolha os cantos pelo tempo litúrgico e pelo momento da celebração.
                    </p>

                    <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                        <Link
                            href={`/${season.key}`}
                            className="rounded-xl bg-amber-400 px-6 py-3 text-center font-semibold text-gray-900 transition hover:bg-amber-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                        >
                            Ver cantos {season.ofSeason}
                        </Link>
                        <a
                            href="#roteiro"
                            className="rounded-xl border border-white/40 px-6 py-3 text-center font-semibold transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                        >
                            Seguir a ordem da Missa
                        </a>
                    </div>
                </div>

                <div>
                    <h2 className={`${title} text-2xl font-semibold`}>Próximas celebrações</h2>
                    <ul className="mt-3 divide-y divide-white/15">
                        {upcomingCelebrations(today).map((c) => (
                            <li key={c.name}>
                                <Link
                                    href={c.href}
                                    className="group flex items-center gap-4 py-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                                >
                                    <span
                                        aria-hidden="true"
                                        className="h-3 w-3 shrink-0 rounded-full ring-2 ring-white/30 transition group-hover:scale-150"
                                        style={{ backgroundColor: COLORS[c.color].accent }}
                                    />
                                    <span className="flex-1 leading-snug group-hover:underline">{c.name}</span>
                                    <time dateTime={isoDate(c.date)} className="shrink-0 text-sm text-white/70">
                                        {diffDays(c.date, today) === 0 ? "hoje" : formatDate(c.date, { day: "numeric", month: "short" })}
                                    </time>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Linha do ano litúrgico: a largura de cada trecho é proporcional à duração */}
            <nav aria-label="Ano litúrgico" className="mt-10">
                <ol className="flex snap-x gap-1.5 overflow-x-auto pb-2">
                    {yearSegments(today).map((s) => {
                        const active = s.start.getTime() === segment.start.getTime();
                        const days = diffDays(s.end, s.start) + 1;
                        const passed = Math.round(((diffDays(today, s.start) + 1) / days) * 100);

                        return (
                            <li
                                key={isoDate(s.start)}
                                className="min-w-[8.5rem] snap-start"
                                style={{ flex: `${days} 1 0%` }}
                            >
                                <Link
                                    href={`/${s.season}`}
                                    aria-current={active ? "date" : undefined}
                                    className={`block h-full rounded-xl p-3 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${
                                        active ? "bg-white/15" : "hover:bg-white/10"
                                    }`}
                                >
                                    <span aria-hidden="true" className="block h-2 overflow-hidden rounded-full bg-white/20">
                                        {active && (
                                            <span
                                                className="block h-full rounded-full"
                                                style={{ width: `${Math.max(passed, 6)}%`, backgroundColor: color.accent }}
                                            />
                                        )}
                                    </span>
                                    <span className="mt-2 block font-semibold">{SEASONS[s.season].label}</span>
                                    <span className="block text-sm text-white/70">
                                        {formatDate(s.start, short)} a {formatDate(s.end, short)}
                                    </span>
                                </Link>
                            </li>
                        );
                    })}
                </ol>
            </nav>
        </section>
    );
}
