import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RelatedLinks } from "@/components/institucional/Blocks";
import { CELEBRATIONS, celebrationPage } from "@/lib/celebracoes";
import { COLORS, SEASONS, currentSegment, diffDays, formatDate, isoDate, nextCelebration, todayInBrazil } from "@/lib/liturgia";

// Atualiza a cada hora para a data da próxima celebração.
export const revalidate = 3600;
export const dynamicParams = false;

const siteUrl = "https://cantosjsm.com.br";
const title = "font-[family-name:var(--font-titulo)]";
const textLink = "font-semibold text-amber-800 underline decoration-amber-400 decoration-2 underline-offset-4 hover:text-amber-700";

export const generateStaticParams = () => CELEBRATIONS.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const page = celebrationPage((await params).slug);
    if (!page) return {};
    const url = `${siteUrl}/celebracoes/${page.slug}`;
    const heading = `${page.name}: o que se celebra e como cantar`;
    return {
        title: heading, // o layout acrescenta " | CantosJSM"
        description: page.description,
        alternates: { canonical: url },
        openGraph: { title: heading, description: page.description, url, siteName: "CantosJSM", type: "article", locale: "pt_BR" },
        twitter: { card: "summary_large_image", title: heading, description: page.description },
    };
}

export default async function CelebrationPage({ params }: { params: Promise<{ slug: string }> }) {
    const page = celebrationPage((await params).slug);
    if (!page) notFound();

    const today = todayInBrazil();
    const next = nextCelebration(page.name, today);
    const color = COLORS[next?.color ?? "branco"];
    const season = SEASONS[currentSegment(today).season];
    const url = `${siteUrl}/celebracoes/${page.slug}`;
    const days = next ? diffDays(next.date, today) : null;

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Article",
        "@id": `${url}#artigo`,
        mainEntityOfPage: url,
        headline: `${page.name}: o que se celebra e como cantar`,
        description: page.description,
        inLanguage: "pt-BR",
        author: { "@id": `${siteUrl}/#organizacao` },
        publisher: { "@id": `${siteUrl}/#organizacao` },
        isPartOf: { "@id": `${siteUrl}/#site` },
    };

    return (
        <div className="space-y-12 md:space-y-20">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <header className="rounded-3xl px-5 py-10 text-white md:px-12 md:py-14" style={{ backgroundColor: color.deep }}>
                <p>
                    <Link href="/formacao-liturgica" className="underline underline-offset-4 hover:text-white/80">
                        Formação litúrgica
                    </Link>
                </p>
                <h1 className={`${title} mt-4 text-5xl font-bold leading-[1.05] md:text-7xl`}>{page.name}</h1>
                {next && (
                    <p className="mt-5 text-lg text-white/90">
                        Próxima celebração: <time dateTime={isoDate(next.date)}>{formatDate(next.date, { weekday: "long", day: "numeric", month: "long" })}</time>
                        {days === 0 ? " (hoje)" : days === 1 ? " (amanhã)" : ` (em ${days} dias)`}.
                    </p>
                )}
            </header>

            <div className="grid gap-8 md:grid-cols-[1fr_2fr] md:gap-12">
                <h2 className={`${title} text-3xl font-bold text-gray-900 md:text-4xl`}>O que se celebra</h2>
                <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-gray-800">
                    {page.about.map((p) => (
                        <p key={p}>{p}</p>
                    ))}
                    <p className="rounded-2xl border border-gray-200 bg-white p-5 text-base">
                        <strong>Quando:</strong> {page.when}
                    </p>
                </div>
            </div>

            <section aria-labelledby="titulo-cantos" className="grid gap-8 md:grid-cols-[1fr_2fr] md:gap-12">
                <h2 id="titulo-cantos" className={`${title} text-3xl font-bold text-gray-900 md:text-4xl`}>E os cantos?</h2>
                <ul className="max-w-2xl space-y-3">
                    {page.music.map((item) => (
                        <li key={item.text} className="rounded-2xl border border-gray-200 bg-white p-5 leading-relaxed text-gray-800">
                            {item.text}
                            {item.href && (
                                <Link href={item.href} className={`${textLink} mt-2 block`}>
                                    {item.link}
                                </Link>
                            )}
                        </li>
                    ))}
                </ul>
            </section>

            <RelatedLinks
                heading="Continue navegando"
                links={[
                    { href: `/${season.key}`, label: `Cantos ${season.ofSeason}`, text: "O tempo litúrgico em que estamos agora." },
                    { href: "/guia-liturgico", label: "Guia litúrgico", text: "A função de cada canto da Missa." },
                    { href: "/formacao-liturgica", label: "Formação litúrgica", text: "Outras celebrações e temas para estudar." },
                ]}
            />
        </div>
    );
}
