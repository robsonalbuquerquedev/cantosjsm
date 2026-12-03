import Link from "next/link";
import CardContentLiturgical from "@/components/CardContentLiturgical";
import { RelatedLinks } from "@/components/institucional/Blocks";
import { CELEBRATIONS } from "@/lib/celebracoes";
import {
    COLORS,
    SEASONS,
    currentSegment,
    diffDays,
    formatDate,
    isoDate,
    nextCelebration,
    todayInBrazil,
    yearSegments,
    type SeasonKey,
} from "@/lib/liturgia";
import { SEASON_CONTENT } from "@/lib/tempos";

const siteUrl = "https://cantosjsm.com.br";
const title = "font-[family-name:var(--font-titulo)]";
const heading = `${title} text-3xl font-bold text-gray-900 md:text-4xl`;
const textLink = "font-semibold text-amber-800 underline decoration-amber-400 decoration-2 underline-offset-4 hover:text-amber-700";

/** Linha sobre onde estamos no calendário em relação a este tempo. */
function whereWeAre(season: SeasonKey, today: Date): string {
    const label = SEASONS[season];
    const now = currentSegment(today);

    if (now.season === season) {
        const left = diffDays(now.end, today) + 1;
        if (season === "advento") {
            const week = Math.floor(diffDays(today, now.start) / 7) + 1;
            return `Estamos no Advento, na ${week}ª semana. Faltam ${left} ${left === 1 ? "dia" : "dias"} para o Natal.`;
        }
        if (season === "quaresma") {
            return `Estamos na Quaresma. Faltam ${left} ${left === 1 ? "dia" : "dias"} para a Páscoa.`;
        }
        return `Estamos ${label.inSeason}.`;
    }

    const upcoming = [...yearSegments(today), ...yearSegments(new Date(today.getTime() + 366 * 86_400_000))]
        .filter((s) => s.season === season && s.start > today)
        .sort((a, b) => a.start.getTime() - b.start.getTime())[0];
    const feminine = season === "quaresma" || season === "pascoa";
    return upcoming ? `${feminine ? "A próxima" : "O próximo"} ${label.label} começa em ${formatDate(upcoming.start, { day: "numeric", month: "long", year: "numeric" })}.` : "";
}

export default function SeasonPage({ season }: { season: SeasonKey }) {
    const content = SEASON_CONTENT[season];
    if (!content) throw new Error(`Sem conteúdo em lib/tempos.ts para o tempo "${season}".`);

    const info = SEASONS[season];
    const color = COLORS[info.color];
    const today = todayInBrazil();
    const url = `${siteUrl}/${season}`;

    const celebrations = content.celebrations
        .map((slug) => CELEBRATIONS.find((c) => c.slug === slug))
        .filter((c): c is NonNullable<typeof c> => Boolean(c))
        .map((page) => ({ page, next: nextCelebration(page.name, today) }))
        .sort((a, b) => (a.next?.date.getTime() ?? 0) - (b.next?.date.getTime() ?? 0));

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "@id": `${url}#pagina`,
        url,
        name: content.heading,
        description: content.lead,
        inLanguage: "pt-BR",
        isPartOf: { "@id": `${siteUrl}/#site` },
        publisher: { "@id": `${siteUrl}/#organizacao` },
        breadcrumb: {
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Início", item: siteUrl },
                { "@type": "ListItem", position: 2, name: content.heading, item: url },
            ],
        },
    };

    return (
        <div className="space-y-12 md:space-y-20">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <header className="rounded-3xl px-5 py-10 text-white md:px-12 md:py-14" style={{ backgroundColor: color.deep }}>
                <h1 className={`${title} text-5xl font-bold leading-[1.05] md:text-7xl`}>{content.heading}</h1>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{content.lead}</p>
                <p className="mt-4" style={{ color: color.accent }}>{whereWeAre(season, today)}</p>
            </header>

            <section aria-labelledby="titulo-partes">
                <h2 id="titulo-partes" className={heading}>Cantos por parte da Missa</h2>
                <p className="mt-3 max-w-2xl text-lg text-gray-700">Escolha a parte da Missa para ver os cantos {info.ofSeason}.</p>
                <div className="mt-6">
                    <CardContentLiturgical basePath={season} />
                </div>
            </section>

            <section aria-labelledby="titulo-sobre" className="grid gap-8 md:grid-cols-[1fr_2fr] md:gap-12">
                <h2 id="titulo-sobre" className={heading}>Sobre o {info.label}</h2>
                <div className="max-w-2xl space-y-8">
                    <div className="space-y-4 text-lg leading-relaxed text-gray-800">
                        {content.about.map((p) => (
                            <p key={p}>{p}</p>
                        ))}
                    </div>
                    <dl className="divide-y divide-gray-200 rounded-3xl border border-gray-200 bg-white">
                        {content.facts.map((f) => (
                            <div key={f.label} className="grid gap-1 p-4 sm:grid-cols-[8rem_1fr] sm:gap-4 md:p-5">
                                <dt className="font-semibold text-gray-600">{f.label}</dt>
                                <dd className="text-gray-900">{f.value}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            <section aria-labelledby="titulo-dicas">
                <h2 id="titulo-dicas" className={heading}>Para quem escolhe os cantos</h2>
                <ul className="mt-6 grid gap-4 md:grid-cols-2">
                    {content.tips.map((tip) => (
                        <li key={tip.title} className="rounded-3xl border border-gray-200 bg-white p-6">
                            <h3 className={`${title} text-2xl font-bold text-gray-900`}>{tip.title}</h3>
                            <p className="mt-2 leading-relaxed text-gray-800">{tip.text}</p>
                            {tip.href && (
                                <Link href={tip.href} className={`${textLink} mt-3 block`}>
                                    {tip.link}
                                </Link>
                            )}
                        </li>
                    ))}
                </ul>
            </section>

            {celebrations.length > 0 && (
                <section aria-labelledby="titulo-celebracoes">
                    <h2 id="titulo-celebracoes" className={heading}>{content.celebrationsTitle}</h2>
                    <ul className="mt-6 grid gap-3 md:grid-cols-2">
                        {celebrations.map(({ page, next }) => (
                            <li key={page.slug}>
                                <Link
                                    href={`/celebracoes/${page.slug}`}
                                    className="group flex h-full items-center gap-4 rounded-2xl border border-gray-200 bg-white p-4 transition-colors hover:border-amber-500 hover:bg-amber-50"
                                >
                                    <span aria-hidden="true" className="h-3 w-3 shrink-0 rounded-full" style={{ backgroundColor: COLORS[next?.color ?? "branco"].strong }} />
                                    <span className="flex-1 font-semibold text-gray-900 group-hover:underline">{page.name}</span>
                                    {next && (
                                        <time dateTime={isoDate(next.date)} className="shrink-0 text-sm text-gray-600">
                                            {diffDays(next.date, today) === 0 ? "hoje" : formatDate(next.date, { day: "numeric", month: "short" })}
                                        </time>
                                    )}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            <RelatedLinks
                heading="Continue navegando"
                links={[
                    ...(content.next ? [content.next] : []),
                    { href: "/guia-liturgico", label: "Guia litúrgico", text: "A função de cada canto da Missa." },
                    { href: "/formacao-liturgica", label: "Formação litúrgica", text: "Celebrações, sinais e gestos da Missa." },
                ]}
            />
        </div>
    );
}
