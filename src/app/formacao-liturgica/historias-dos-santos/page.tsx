import type { Metadata } from "next";
import Link from "next/link";
import SaintsExplorer, { type ExplorerSaint } from "@/components/santos/SaintsExplorer";
import { RelatedLinks } from "@/components/institucional/Blocks";
import { SAINTS, nextFeast } from "@/lib/santos";
import { STORIES, hasStory } from "@/lib/historias-santos";
import { diffDays, formatDate, isoDate, todayInBrazil } from "@/lib/liturgia";

// Atualiza a cada hora para "Próximas celebrações".
export const revalidate = 3600;

const siteUrl = "https://cantosjsm.com.br";
const url = `${siteUrl}/formacao-liturgica/historias-dos-santos`;
const name = "Histórias dos Santos: vidas que inspiram a fé";
const description =
    "Conheça santos da Igreja: mártires e não mártires, os mais conhecidos e os que mais marcaram a história. Histórias completas e novos santos adicionados aos poucos.";

export const metadata: Metadata = {
    title: name, // o layout acrescenta " | CantosJSM"
    description,
    alternates: { canonical: url },
    openGraph: { title: name, description, url, siteName: "CantosJSM", type: "website", locale: "pt_BR" },
    twitter: { card: "summary_large_image", title: name, description },
};

const title = "font-[family-name:var(--font-titulo)]";
const heading = `${title} text-3xl font-bold text-gray-900 md:text-4xl`;

export default function HistoriasDosSantosPage() {
    const today = todayInBrazil();

    const saints: ExplorerSaint[] = SAINTS.map((s) => {
        const date = nextFeast(s, today);
        const story = hasStory(s.slug);
        return {
            slug: s.slug,
            name: s.name,
            period: s.period,
            martyr: s.martyr,
            famous: s.tags.includes("conhecido"),
            impact: s.tags.includes("impacto"),
            summary: s.summary,
            feastLabel: formatDate(date, { day: "numeric", month: "long" }),
            daysUntil: diffDays(date, today),
            hasStory: story,
            href: story ? `/formacao-liturgica/historias-dos-santos/${s.slug}` : s.href,
        };
    });

    const featured = saints.filter((s) => s.hasStory);
    const upcoming = [...saints].sort((a, b) => a.daysUntil - b.daysUntil).slice(0, 4);
    const total = Object.keys(STORIES).length;

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "@id": `${url}#pagina`,
        url,
        name,
        description,
        inLanguage: "pt-BR",
        isPartOf: { "@id": `${siteUrl}/#site` },
        publisher: { "@id": `${siteUrl}/#organizacao` },
        mainEntity: {
            "@type": "ItemList",
            itemListElement: featured.map((s, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: s.name,
                url: `${siteUrl}${s.href}`,
            })),
        },
    };

    return (
        <div className="space-y-12 md:space-y-20">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <header className="rounded-3xl bg-[#16264a] px-5 py-10 text-white md:px-12 md:py-14">
                <p>
                    <Link href="/formacao-liturgica" className="underline underline-offset-4 hover:text-white/80">
                        Formação litúrgica
                    </Link>
                </p>
                <h1 className={`${title} mt-4 text-5xl font-bold leading-[1.05] md:text-7xl`}>Histórias dos Santos</h1>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">
                    {SAINTS.length} santos para conhecer, de mártires dos primeiros séculos a santos do Brasil. Para {total === 1 ? "um deles" : `${total} deles`}, há uma história contada em detalhes, e novas histórias entram aos poucos.
                </p>
            </header>

            {featured.length > 0 && (
                <section aria-labelledby="titulo-completas">
                    <h2 id="titulo-completas" className={heading}>História completa</h2>
                    <p className="mt-3 max-w-2xl text-lg text-gray-700">Vida contada em etapas, com linha do tempo, legado e fontes.</p>
                    <ul className="mt-6 grid gap-4 md:grid-cols-2">
                        {featured.map((s) => (
                            <li key={s.slug}>
                                <Link
                                    href={s.href!}
                                    className="group block h-full rounded-3xl border border-amber-400 bg-amber-400 p-6 transition-colors hover:bg-amber-300 md:p-8"
                                >
                                    <span className={`${title} block text-3xl font-bold text-gray-900 group-hover:underline md:text-4xl`}>{s.name}</span>
                                    <span className="mt-1 block text-gray-900">{s.period} · celebração em {s.feastLabel}</span>
                                    <span className="mt-4 block text-lg leading-relaxed text-gray-900">{s.summary}</span>
                                    <span className="mt-4 block font-semibold text-gray-900 underline underline-offset-4">Ler a história completa</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            <section aria-labelledby="titulo-proximas">
                <h2 id="titulo-proximas" className={heading}>Próximas celebrações de santos</h2>
                <ul className="mt-6 grid gap-3 md:grid-cols-2">
                    {upcoming.map((s) => {
                        const date = new Date(today.getTime() + s.daysUntil * 86_400_000);
                        const row = (
                            <>
                                <span className="flex-1 font-semibold text-gray-900">{s.name}</span>
                                <time dateTime={isoDate(date)} className="shrink-0 text-sm text-gray-600">
                                    {s.daysUntil === 0 ? "hoje" : formatDate(date, { day: "numeric", month: "short" })}
                                </time>
                            </>
                        );
                        return (
                            <li key={s.slug}>
                                {s.href ? (
                                    <Link href={s.href} className="flex h-full items-center gap-4 rounded-2xl border border-gray-200 bg-white p-4 transition-colors hover:border-amber-500 hover:bg-amber-50">
                                        {row}
                                    </Link>
                                ) : (
                                    <div className="flex h-full items-center gap-4 rounded-2xl border border-gray-200 bg-white p-4">{row}</div>
                                )}
                            </li>
                        );
                    })}
                </ul>
            </section>

            <section aria-labelledby="titulo-todos">
                <h2 id="titulo-todos" className={heading}>Todos os santos</h2>
                <p className="mt-3 max-w-2xl text-lg text-gray-700">
                    Filtre por mártires, por santos mais conhecidos ou pelos que mais influenciaram a Igreja.
                </p>
                <div className="mt-6">
                    <SaintsExplorer saints={saints} />
                </div>
            </section>

            <RelatedLinks
                heading="Continue navegando"
                links={[
                    { href: "/formacao-liturgica/solenidades", label: "Solenidades", text: "As maiores celebrações do ano e seus cantos." },
                    { href: "/hinos", label: "Hinos", text: "Cantos de louvor para a sua comunidade." },
                    { href: "/formacao-liturgica", label: "Formação litúrgica", text: "Celebrações, sinais e gestos da Missa." },
                ]}
            />
        </div>
    );
}
