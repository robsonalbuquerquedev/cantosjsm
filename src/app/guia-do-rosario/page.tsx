import type { Metadata } from "next";
import PageIndex from "@/components/guias/PageIndex";
import { MysteryCards, PrayNow, TodayLine } from "@/components/guias/Terco";
import { RelatedLinks } from "@/components/institucional/Blocks";
import { formatDate, todayInBrazil } from "@/lib/liturgia";
import { PRAYERS, mysteryKeyOf } from "@/lib/rosario";

// Atualiza a cada hora para destacar os mistérios do dia.
export const revalidate = 3600;

const siteUrl = "https://cantosjsm.com.br";
const url = `${siteUrl}/guia-do-rosario`;
const name = "Guia do Rosário: como rezar o Terço passo a passo";
const description =
    "Aprenda a rezar o Terço passo a passo, veja os mistérios de cada dia da semana e as orações do Rosário, e reze acompanhando conta por conta.";
const image = { url: `${siteUrl}/og-image.png`, width: 1200, height: 630, alt: "Guia do Rosário - CantosJSM" };

export const metadata: Metadata = {
    title: name, // o layout acrescenta " | CantosJSM"
    description,
    alternates: { canonical: url },
    openGraph: {
        title: name,
        description,
        url,
        siteName: "CantosJSM",
        type: "article",
        locale: "pt_BR",
        images: [image],
    },
    twitter: { card: "summary_large_image", title: name, description, images: [image.url] },
};

const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#artigo`,
    mainEntityOfPage: url,
    headline: name,
    description,
    inLanguage: "pt-BR",
    image: image.url,
    author: { "@id": `${siteUrl}/#organizacao` },
    publisher: { "@id": `${siteUrl}/#organizacao` },
    isPartOf: { "@id": `${siteUrl}/#site` },
};

const title = "font-[family-name:var(--font-titulo)]";
const heading = `${title} text-3xl font-bold text-gray-900 md:text-4xl`;

const steps = [
    <>Segurando o crucifixo, inicie com o sinal da cruz.</>,
    <>
        Ainda no crucifixo, reze o <strong>Creio</strong>.
    </>,
    <>
        Na primeira conta grande, reze um <strong>Pai Nosso</strong>; nas três contas pequenas, três{" "}
        <strong>Ave-Marias</strong> (pedindo fé, esperança e caridade); depois, um <strong>Glória</strong>.
    </>,
    <>
        Anuncie o primeiro mistério correspondente ao dia e reze um <strong>Pai Nosso</strong>.
    </>,
    <>
        Reze <strong>dez Ave-Marias</strong>, meditando o mistério anunciado, e conclua com um <strong>Glória</strong>.
    </>,
    <>
        Repita o mesmo para os <strong>cinco mistérios</strong> (Pai Nosso + dez Ave-Marias + Glória em cada dezena).
    </>,
    <>
        Ao final, reze a <strong>Salve Rainha</strong> e, se desejar, outras orações de devoção, como a oração de São
        Miguel Arcanjo ou um oferecimento.
    </>,
];

const week = [
    ["Segunda-feira", "Gozosos"],
    ["Terça-feira", "Dolorosos"],
    ["Quarta-feira", "Gloriosos"],
    ["Quinta-feira", "Luminosos"],
    ["Sexta-feira", "Dolorosos"],
    ["Sábado", "Gozosos"],
    ["Domingo", "Gloriosos"],
];

export default function GuiaDoRosarioPage() {
    const today = todayInBrazil();
    const todayKey = mysteryKeyOf(today);
    const weekday = formatDate(today, { weekday: "long" });

    return (
        <div className="space-y-12 md:space-y-20">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <header className="rounded-3xl bg-[#16264a] px-5 py-10 text-white md:px-12 md:py-14">
                <h1 className={`${title} text-5xl font-bold leading-[1.05] md:text-7xl`}>Guia do Rosário</h1>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">
                    Passo a passo simples para rezar o Rosário, o Terço, conhecer os mistérios, dias e todas as orações.
                </p>
                <TodayLine initialToday={todayKey} initialWeekday={weekday} />
                <a
                    href="#rezar-agora"
                    className="mt-7 inline-block rounded-xl bg-amber-400 px-6 py-3 font-semibold text-gray-900 transition-colors hover:bg-amber-300"
                >
                    Rezar o terço agora
                </a>
            </header>

            <PageIndex
                items={[
                    { id: "rezar-agora", label: "Rezar agora" },
                    { id: "o-que-e", label: "O que é o Rosário" },
                    { id: "passo-passo", label: "Como rezar o Terço" },
                    { id: "misterios", label: "Mistérios" },
                    { id: "dias-da-semana", label: "Dias da semana" },
                    { id: "oracoes", label: "Orações" },
                ]}
            />

            <PrayNow initialToday={todayKey} />

            <section id="o-que-e" aria-labelledby="titulo-o-que-e" className="scroll-mt-20 grid gap-4 md:grid-cols-[1fr_2fr] md:gap-12">
                <h2 id="titulo-o-que-e" className={heading}>
                    O que é o Rosário e o Terço?
                </h2>
                <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-gray-800">
                    <p>
                        O Rosário é uma oração contemplativa na qual meditamos a vida de Jesus e de Maria, dividida em
                        mistérios. Tradicionalmente, o Rosário completo possui quatro conjuntos de mistérios, com cinco
                        dezenas em cada um.
                    </p>
                    <p>
                        O Terço é uma parte do Rosário: rezamos apenas um conjunto de cinco mistérios por vez (Gozosos,
                        Luminosos, Dolorosos ou Gloriosos), o que costuma ser feito diariamente, de acordo com o dia da
                        semana.
                    </p>
                </div>
            </section>

            <section id="passo-passo" aria-labelledby="titulo-passo-passo" className="scroll-mt-20">
                <h2 id="titulo-passo-passo" className={heading}>
                    Como rezar o Terço (passo a passo)
                </h2>
                {/* a linha liga os passos como um cordão de contas */}
                <ol className="relative mt-8 max-w-3xl space-y-6 before:absolute before:bottom-5 before:left-5 before:top-5 before:w-px before:bg-amber-300">
                    {steps.map((step, i) => (
                        <li key={i} className="relative flex gap-4">
                            <span
                                aria-hidden="true"
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-400 font-bold text-gray-900"
                            >
                                {i + 1}
                            </span>
                            <p className="pt-1.5 text-lg leading-relaxed text-gray-800">{step}</p>
                        </li>
                    ))}
                </ol>
                <p className="mt-6 text-sm text-gray-600">
                    As orações do início e do fim podem variar conforme o costume de cada comunidade.
                </p>
            </section>

            <section id="misterios" aria-labelledby="titulo-misterios" className="scroll-mt-20">
                <h2 id="titulo-misterios" className={heading}>
                    Mistérios do Rosário
                </h2>
                <MysteryCards initialToday={todayKey} />
            </section>

            <section id="dias-da-semana" aria-labelledby="titulo-dias" className="scroll-mt-20">
                <h2 id="titulo-dias" className={heading}>
                    Dias da semana de cada mistério
                </h2>
                <dl className="mt-6 max-w-2xl divide-y divide-gray-200 rounded-3xl border border-gray-200 bg-white px-6">
                    {week.map(([day, set]) => (
                        <div key={day} className="flex flex-wrap justify-between gap-x-4 py-3">
                            <dt className="font-semibold text-gray-900">{day}</dt>
                            <dd className="text-gray-700">
                                Mistérios {set}
                                {day === "Domingo" && <span className="text-gray-600"> (ou conforme o tempo litúrgico)</span>}
                            </dd>
                        </div>
                    ))}
                </dl>
            </section>

            <section id="oracoes" aria-labelledby="titulo-oracoes" className="scroll-mt-20">
                <h2 id="titulo-oracoes" className={heading}>
                    Orações do Rosário
                </h2>
                <div className="mt-6 gap-4 md:columns-2">
                    {Object.values(PRAYERS).map((prayer) => (
                        <article key={prayer.name} className="mb-4 break-inside-avoid rounded-3xl border border-gray-200 bg-white p-6">
                            <h3 className={`${title} text-2xl font-bold text-amber-700`}>{prayer.name}</h3>
                            <p className="mt-2 leading-relaxed text-gray-800">{prayer.text}</p>
                        </article>
                    ))}
                </div>
            </section>

            <RelatedLinks
                heading="Quer aprofundar ainda mais?"
                links={[
                    {
                        href: "/guia-liturgico",
                        label: "Guia Litúrgico",
                        text: "Veja também nosso Guia Litúrgico completo, com explicações simples, claras e organizadas para quem deseja entender cada parte da Santa Missa.",
                    },
                    {
                        href: "/formacao-liturgica",
                        label: "Formação litúrgica",
                        text: "Para entender o que se celebra e cantar com sentido.",
                    },
                ]}
            />
        </div>
    );
}
