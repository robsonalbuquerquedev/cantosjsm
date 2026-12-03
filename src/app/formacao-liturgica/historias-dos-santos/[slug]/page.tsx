import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageIndex from "@/components/guias/PageIndex";
import { RelatedLinks } from "@/components/institucional/Blocks";
import { SAINTS, TAG_LABELS, nextFeast, saintBySlug } from "@/lib/santos";
import { STORIES, storyOf } from "@/lib/historias-santos";
import { COLORS, diffDays, formatDate, isoDate, todayInBrazil } from "@/lib/liturgia";

export const revalidate = 3600;
// Só existem páginas para os santos registrados em lib/historias-santos.
export const dynamicParams = false;

const siteUrl = "https://cantosjsm.com.br";
const title = "font-[family-name:var(--font-titulo)]";
const textLink = "font-semibold text-amber-800 underline decoration-amber-400 decoration-2 underline-offset-4 hover:text-amber-700";
const heading = `${title} text-3xl font-bold text-gray-900 md:text-4xl`;

export const generateStaticParams = () => Object.keys(STORIES).map((slug) => ({ slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const slug = (await params).slug;
    const saint = saintBySlug(slug);
    const story = storyOf(slug);
    if (!saint || !story) return {};
    const url = `${siteUrl}/formacao-liturgica/historias-dos-santos/${slug}`;
    const heading = `${saint.name}: a história de sua vida`;
    return {
        title: heading, // o layout acrescenta " | CantosJSM"
        description: story.description,
        alternates: { canonical: url },
        openGraph: { title: heading, description: story.description, url, siteName: "CantosJSM", type: "article", locale: "pt_BR", modifiedTime: story.updated },
        twitter: { card: "summary_large_image", title: heading, description: story.description },
    };
}

export default async function SaintStoryPage({ params }: { params: Promise<{ slug: string }> }) {
    const slug = (await params).slug;
    const saint = saintBySlug(slug);
    const story = storyOf(slug);
    if (!saint || !story) notFound();

    const today = todayInBrazil();
    const feast = nextFeast(saint, today);
    const days = diffDays(feast, today);
    // Vermelho para mártires, branco para os demais, como na liturgia.
    const color = COLORS[saint.martyr ? "vermelho" : "branco"];
    const url = `${siteUrl}/formacao-liturgica/historias-dos-santos/${slug}`;

    const words = [story.lead, ...story.chapters.flatMap((c) => c.paragraphs)].join(" ").split(/\s+/).length;
    const minutes = Math.max(1, Math.round(words / 200));

    const others = SAINTS.filter((s) => s.slug !== slug && STORIES[s.slug]);

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Article",
        "@id": `${url}#artigo`,
        mainEntityOfPage: url,
        headline: `${saint.name}: a história de sua vida`,
        description: story.description,
        inLanguage: "pt-BR",
        dateModified: story.updated,
        about: { "@type": "Person", name: saint.name },
        author: { "@id": `${siteUrl}/#organizacao` },
        publisher: { "@id": `${siteUrl}/#organizacao` },
        isPartOf: { "@id": `${siteUrl}/#site` },
    };

    const index = [
        ...story.chapters.map((c) => ({ id: c.id, label: c.title })),
        { id: "linha-do-tempo", label: "Linha do tempo" },
        { id: "legado", label: "Legado" },
        { id: "cantos", label: "Cantos" },
        { id: "fontes", label: "Fontes" },
    ];

    return (
        <div className="space-y-12 md:space-y-20">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <header className="rounded-3xl px-5 py-10 text-white md:px-12 md:py-14" style={{ backgroundColor: color.deep }}>
                <p>
                    <Link href="/formacao-liturgica/historias-dos-santos" className="underline underline-offset-4 hover:text-white/80">
                        Histórias dos Santos
                    </Link>
                </p>
                <h1 className={`${title} mt-4 text-5xl font-bold leading-[1.05] md:text-7xl`}>{saint.name}</h1>
                <p className="mt-5 text-lg text-white/90">
                    {saint.period}
                    {saint.martyr ? " · mártir" : ""}
                    {saint.tags.length > 0 ? ` · ${saint.tags.map((t) => TAG_LABELS[t].toLowerCase()).join(", ")}` : ""}
                </p>
                <p className="mt-2 text-white/90">
                    Próxima celebração:{" "}
                    <time dateTime={isoDate(feast)}>{formatDate(feast, { weekday: "long", day: "numeric", month: "long" })}</time>
                    {days === 0 ? " (hoje)" : days === 1 ? " (amanhã)" : ` (em ${days} dias)`}.
                </p>
                <p className="mt-2 text-sm text-white/80">Leitura de {minutes} min</p>
            </header>

            <div className="grid gap-8 md:grid-cols-[2fr_1fr] md:gap-12">
                <p className="max-w-2xl text-xl leading-relaxed text-gray-800">{story.lead}</p>
                <aside aria-label="Em resumo" className="rounded-3xl border border-gray-200 bg-white p-6">
                    <h2 className={`${title} text-2xl font-bold text-gray-900`}>Em resumo</h2>
                    <dl className="mt-3 space-y-3">
                        {story.facts.map((f) => (
                            <div key={f.label}>
                                <dt className="text-sm font-semibold text-gray-600">{f.label}</dt>
                                <dd className="text-gray-900">{f.value}</dd>
                            </div>
                        ))}
                    </dl>
                </aside>
            </div>

            <PageIndex items={index} />

            {story.chapters.map((chapter) => (
                <section key={chapter.id} id={chapter.id} aria-labelledby={`${chapter.id}-titulo`} className="grid scroll-mt-20 gap-6 md:grid-cols-[1fr_2fr] md:gap-12">
                    <div>
                        <h2 id={`${chapter.id}-titulo`} className={heading}>{chapter.title}</h2>
                        {chapter.years && <p className="mt-2 text-gray-600">{chapter.years}</p>}
                    </div>
                    <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-gray-800">
                        {chapter.paragraphs.map((p) => (
                            <p key={p}>{p}</p>
                        ))}
                    </div>
                </section>
            ))}

            <section id="linha-do-tempo" aria-labelledby="linha-do-tempo-titulo" className="scroll-mt-20">
                <h2 id="linha-do-tempo-titulo" className={heading}>Linha do tempo</h2>
                <ol className="mt-6 max-w-2xl divide-y divide-gray-200 rounded-3xl border border-gray-200 bg-white">
                    {story.timeline.map((t) => (
                        <li key={t.when + t.text} className="grid grid-cols-[5.5rem_1fr] gap-4 p-4 md:grid-cols-[7rem_1fr] md:p-5">
                            <span className={`${title} text-xl font-bold`} style={{ color: color.strong }}>{t.when}</span>
                            <span className="text-gray-800">{t.text}</span>
                        </li>
                    ))}
                </ol>
            </section>

            <section id="legado" aria-labelledby="legado-titulo" className="grid scroll-mt-20 gap-6 md:grid-cols-[1fr_2fr] md:gap-12">
                <h2 id="legado-titulo" className={heading}>Legado</h2>
                <ul className="max-w-2xl space-y-3">
                    {story.legacy.map((item) => (
                        <li key={item} className="rounded-2xl border border-gray-200 bg-white p-5 leading-relaxed text-gray-800">{item}</li>
                    ))}
                </ul>
            </section>

            <section id="cantos" aria-labelledby="cantos-titulo" className="grid scroll-mt-20 gap-6 md:grid-cols-[1fr_2fr] md:gap-12">
                <h2 id="cantos-titulo" className={heading}>E os cantos?</h2>
                <ul className="max-w-2xl space-y-3">
                    {story.music.map((item) => (
                        <li key={item.text} className="rounded-2xl border border-gray-200 bg-white p-5 leading-relaxed text-gray-800">
                            {item.text}
                            {item.href && (
                                <Link href={item.href} className={`${textLink} mt-2 block`}>{item.link}</Link>
                            )}
                        </li>
                    ))}
                </ul>
            </section>

            <section id="fontes" aria-labelledby="fontes-titulo" className="scroll-mt-20">
                <h2 id="fontes-titulo" className={`${title} text-2xl font-bold text-gray-900`}>Fontes</h2>
                <ul className="mt-3 max-w-2xl list-disc space-y-1 pl-5 text-gray-700">
                    {story.sources.map((s) => (
                        <li key={s.title}>
                            {s.url ? (
                                <a href={s.url} target="_blank" rel="noopener noreferrer" className={textLink}>{s.title}</a>
                            ) : (
                                s.title
                            )}
                        </li>
                    ))}
                </ul>
                <p className="mt-3 text-sm text-gray-600">Texto revisado em {formatDate(new Date(story.updated + "T00:00:00Z"), { day: "numeric", month: "long", year: "numeric" })}.</p>
            </section>

            <RelatedLinks
                heading="Continue navegando"
                links={[
                    { href: "/formacao-liturgica/historias-dos-santos", label: others.length > 0 ? "Outros santos" : "Todos os santos", text: others.length > 0 ? `Mais ${others.length} histórias completas e a lista de santos.` : "Veja a lista de santos e filtre por mártires ou mais conhecidos." },
                    { href: "/hinos", label: "Hinos", text: "Cantos de louvor para a sua comunidade." },
                    { href: "/formacao-liturgica", label: "Formação litúrgica", text: "Celebrações, sinais e gestos da Missa." },
                ]}
            />
        </div>
    );
}
