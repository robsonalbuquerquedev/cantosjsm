import type { Metadata } from "next";
import Link from "next/link";
import { RelatedLinks } from "@/components/institucional/Blocks";
import { diffDays, formatDate, isoDate, nextCelebration, todayInBrazil } from "@/lib/liturgia";

// Atualiza a cada hora para a data da próxima Epifania.
export const revalidate = 3600;

const siteUrl = "https://cantosjsm.com.br";
const url = `${siteUrl}/formacao-liturgica/dia-de-reis`;
const name = "Dia de Reis (Epifania do Senhor): significado e cantos";
const description =
    "Entenda o significado litúrgico da Epifania, os Reis Magos, a estrela, os dons de ouro, incenso e mirra e os cantos próprios desta celebração.";

export const metadata: Metadata = {
    title: name, // o layout acrescenta " | CantosJSM"
    description,
    alternates: { canonical: url },
    openGraph: { title: name, description, url, siteName: "CantosJSM", type: "article", locale: "pt_BR" },
    twitter: { card: "summary_large_image", title: name, description },
};

const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#artigo`,
    mainEntityOfPage: url,
    headline: name,
    description,
    inLanguage: "pt-BR",
    author: { "@id": `${siteUrl}/#organizacao` },
    publisher: { "@id": `${siteUrl}/#organizacao` },
    isPartOf: { "@id": `${siteUrl}/#site` },
};

const title = "font-[family-name:var(--font-titulo)]";
const heading = `${title} text-3xl font-bold text-gray-900 md:text-4xl`;
const row = "grid gap-4 md:grid-cols-[1fr_2fr] md:gap-12";
const prose = "max-w-2xl space-y-4 text-lg leading-relaxed text-gray-800";

const gifts = [
    { gift: "Ouro", text: "reconhece Jesus como Rei." },
    { gift: "Incenso", text: "reconhece Jesus como Deus." },
    { gift: "Mirra", text: "recorda sua humanidade e sua entrega." },
];

export default function DiaDeReisPage() {
    const today = todayInBrazil();
    const next = nextCelebration("Epifania do Senhor", today);

    return (
        <div className="space-y-12 md:space-y-20">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <header className="rounded-3xl bg-[#4a3308] px-5 py-10 text-white md:px-12 md:py-14">
                <p>
                    <Link href="/formacao-liturgica" className="underline underline-offset-4 hover:text-white/80">
                        Formação litúrgica
                    </Link>
                </p>
                <h1 className={`${title} mt-4 text-4xl font-bold leading-[1.05] md:text-7xl`}>Dia de Reis (Epifania do Senhor)</h1>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">
                    Entenda o significado litúrgico da Epifania, os símbolos dos Reis Magos, a estrela, os dons e os cantos
                    próprios desta celebração.
                </p>
                {next && (
                    <p className="mt-3 text-amber-200">
                        Próxima Epifania: <time dateTime={isoDate(next.date)}>{formatDate(next.date, { weekday: "long", day: "numeric", month: "long" })}</time>
                        {` (em ${diffDays(next.date, today)} dias)`}.
                    </p>
                )}
            </header>

            <section className="max-w-3xl space-y-4 text-xl leading-relaxed text-gray-800 md:text-2xl md:leading-relaxed">
                <p>
                    O Dia de Reis é celebrado em <strong>6 de janeiro</strong> (no Brasil, no domingo entre 2 e 8 de
                    janeiro) e é uma das grandes festas do Tempo do Natal. Ele celebra um momento muito especial:{" "}
                    <strong>Jesus se manifesta ao mundo inteiro</strong>.
                </p>
                <p>
                    Na liturgia, essa celebração recebe o nome de <strong>Epifania do Senhor</strong>, palavra que
                    significa “manifestação”. Deus se mostra não apenas a um povo, mas a todos.
                </p>
            </section>

            <section aria-labelledby="t-epifania" className={row}>
                <h2 id="t-epifania" className={heading}>O que é a Epifania?</h2>
                <p className={prose}>
                    A Epifania recorda que Jesus não veio só para Israel, mas para toda a humanidade. Os Reis Magos
                    representam os povos de todas as nações que reconhecem Cristo como luz e salvação.
                </p>
            </section>

            <section aria-labelledby="t-magos" className={row}>
                <h2 id="t-magos" className={heading}>Os Reis Magos</h2>
                <p className={prose}>
                    Os Magos eram sábios vindos do Oriente. Eles não conheciam as Escrituras de Israel, mas souberam ler os
                    sinais de Deus na criação. Ao encontrar o Menino Jesus, eles se ajoelham e o adoram.
                </p>
            </section>

            <section aria-labelledby="t-estrela" className={row}>
                <h2 id="t-estrela" className={heading}>A Estrela</h2>
                <p className={prose}>
                    A estrela é símbolo da luz de Deus que guia. Na liturgia, ela nos lembra que quem se coloca a caminho
                    encontra Cristo.
                </p>
            </section>

            <section aria-labelledby="t-dons">
                <h2 id="t-dons" className={heading}>Os Dons Oferecidos</h2>
                <ul className="mt-6 grid gap-4 md:grid-cols-3">
                    {gifts.map((item) => (
                        <li key={item.gift} className="rounded-3xl border border-amber-200 bg-amber-50 p-6">
                            <strong className={`${title} block text-3xl font-bold text-gray-900`}>{item.gift}</strong>
                            <span className="mt-2 block text-lg text-gray-800">{item.text}</span>
                        </li>
                    ))}
                </ul>
            </section>

            <section aria-labelledby="t-cantos" className={row}>
                <h2 id="t-cantos" className={heading}>Cantos Próprios da Celebração</h2>
                <div className={prose}>
                    <p>Na Epifania, os cantos devem expressar alegria, luz e manifestação. É comum que falem de:</p>
                    <ul className="list-disc space-y-1 pl-6 marker:text-amber-600">
                        <li>Luz que brilha para todos os povos</li>
                        <li>Caminho, estrela e revelação</li>
                        <li>Adoração e reconhecimento de Cristo</li>
                    </ul>
                    <p>
                        <Link
                            href="/natal"
                            className="font-semibold text-amber-800 underline decoration-amber-400 decoration-2 underline-offset-4 hover:text-amber-700"
                        >
                            Ver cantos do Natal
                        </Link>
                    </p>
                </div>
            </section>

            <RelatedLinks
                heading="Continue estudando"
                links={[
                    {
                        href: "/formacao-liturgica/canto-liturgico-vs-canto-religioso",
                        label: "Canto litúrgico × religioso",
                        text: "Entenda a diferença antes de montar o repertório.",
                    },
                    { href: "/guia-liturgico", label: "Guia litúrgico", text: "A função de cada canto da Missa." },
                    { href: "/formacao-liturgica", label: "Mais temas", text: "Celebrações do ano e outros assuntos." },
                ]}
            />
        </div>
    );
}
