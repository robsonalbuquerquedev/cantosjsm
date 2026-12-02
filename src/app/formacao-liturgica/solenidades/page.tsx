import type { Metadata } from "next";
import Link from "next/link";
import { RelatedLinks } from "@/components/institucional/Blocks";
import { CELEBRATIONS } from "@/lib/celebracoes";
import { COLORS, diffDays, formatDate, isoDate, nextCelebration, todayInBrazil } from "@/lib/liturgia";

// Atualiza a cada hora para as datas e a ordem das próximas solenidades.
export const revalidate = 3600;

const siteUrl = "https://cantosjsm.com.br";
const url = `${siteUrl}/formacao-liturgica/solenidades`;
const name = "Solenidades do ano litúrgico: o que são e como cantar";
const description =
    "Saiba o que são as solenidades, quais as principais do ano, quando acontecem e o que muda nos cantos da Missa, como o Glória e o Creio.";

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

/** `name` deve ser igual ao nome no calendário (lib/liturgia.ts). */
const solemnities = [
    { name: "São José, Esposo de Maria", text: "O esposo de Maria e pai adotivo de Jesus, padroeiro da Igreja universal." },
    { name: "Anunciação do Senhor", text: "O anjo anuncia a Maria que ela será a Mãe do Salvador." },
    { name: "Sagrado Coração de Jesus", text: "A Igreja honra o amor de Cristo pela humanidade." },
    { name: "Santa Maria, Mãe de Deus", text: "Maria é honrada como Mãe de Deus, na oitava do Natal. É também o Dia Mundial da Paz." },
    { name: "Epifania do Senhor", text: "Jesus se manifesta a todos os povos, representados pelos Magos.", href: "/formacao-liturgica/dia-de-reis" },
    { name: "Domingo de Páscoa", text: "A Ressurreição do Senhor, centro de todo o ano litúrgico." },
    { name: "Ascensão do Senhor", text: "Jesus sobe ao Céu, quarenta dias depois da Páscoa." },
    { name: "Pentecostes", text: "A vinda do Espírito Santo sobre os apóstolos, que encerra o Tempo Pascal." },
    { name: "Santíssima Trindade", text: "A Igreja louva o mistério de um só Deus em três pessoas." },
    { name: "Corpus Christi", text: "Celebra a presença de Cristo na Eucaristia." },
    { name: "Natividade de São João Batista", text: "O precursor que preparou o caminho do Senhor." },
    { name: "São Pedro e São Paulo", text: "Os dois apóstolos colunas da Igreja." },
    { name: "Assunção de Nossa Senhora", text: "Maria é elevada ao Céu em corpo e alma." },
    { name: "Nossa Senhora Aparecida", text: "Padroeira do Brasil." },
    { name: "Todos os Santos", text: "A Igreja louva todos os que já alcançaram a plenitude de Deus." },
    { name: "Cristo Rei do Universo", text: "Fecha o ano litúrgico, proclamando Cristo Rei de tudo o que existe." },
    { name: "Imaculada Conceição", text: "Maria foi preservada do pecado original desde o primeiro instante." },
    { name: "Natal do Senhor", text: "O nascimento de Jesus, Deus que se faz um de nós." },
];

const changes = [
    {
        heading: "O Glória é cantado",
        text: "Mesmo no Advento e na Quaresma, quando é omitido nos domingos, o Glória é cantado nas solenidades (IGMR 53).",
    },
    {
        heading: "Reza-se o Creio",
        text: "Além dos domingos, o Creio é rezado em todas as solenidades (IGMR 68).",
    },
    {
        heading: "Mais solenidade nos cantos",
        text: "É dia de escolher os cantos mais festivos do repertório, sempre de acordo com o tema da celebração e com a cor do dia.",
    },
];

export default function SolenidadesPage() {
    const today = todayInBrazil();
    const items = solemnities
        .map((s) => ({ ...s, next: nextCelebration(s.name, today) }))
        .filter((s) => s.next)
        .sort((a, b) => a.next!.date.getTime() - b.next!.date.getTime());

    const linkFor = (s: (typeof items)[number]) => {
        if (s.href) return s.href;
        const page = CELEBRATIONS.find((c) => c.name === s.name);
        return page ? `/celebracoes/${page.slug}` : s.next!.href;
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
                <h1 className={`${title} mt-4 text-5xl font-bold leading-[1.05] md:text-7xl`}>Solenidades</h1>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">
                    As solenidades são as celebrações de maior importância no calendário da Igreja. Veja as principais, quando
                    acontecem e o que muda nos cantos da Missa.
                </p>
            </header>

            <section aria-labelledby="t-muda" className="grid gap-8 md:grid-cols-[1fr_2fr] md:gap-12">
                <h2 id="t-muda" className={heading}>O que muda nos cantos</h2>
                <ul className="grid gap-4 sm:grid-cols-3 md:max-w-3xl">
                    {changes.map((c) => (
                        <li key={c.heading} className="rounded-3xl border border-gray-200 bg-white p-6">
                            <h3 className={`${title} text-2xl font-bold text-amber-700`}>{c.heading}</h3>
                            <p className="mt-2 leading-relaxed text-gray-800">{c.text}</p>
                        </li>
                    ))}
                </ul>
            </section>

            <section aria-labelledby="t-ano">
                <h2 id="t-ano" className={heading}>As próximas solenidades</h2>
                <p className="mt-3 max-w-2xl text-gray-700">
                    Em ordem de data, a partir de hoje. Algumas datas são transferidas para o domingo no Brasil, e as
                    dioceses podem ter regras próprias.
                </p>
                <ol className="mt-8 divide-y divide-gray-200 border-y border-gray-200">
                    {items.map((s) => {
                        const days = diffDays(s.next!.date, today);
                        return (
                            <li key={s.name}>
                                <Link href={linkFor(s)} className="group grid gap-1 py-5 md:grid-cols-[12rem_1fr_auto] md:items-center md:gap-8">
                                    <time dateTime={isoDate(s.next!.date)} className="flex items-center gap-3 text-gray-700">
                                        <span aria-hidden="true" className="h-3 w-3 shrink-0 rounded-full ring-1 ring-gray-300" style={{ backgroundColor: COLORS[s.next!.color].strong }} />
                                        {days === 0 ? "Hoje" : formatDate(s.next!.date, { day: "numeric", month: "long" })}
                                    </time>
                                    <span>
                                        <span className={`${title} block text-2xl font-bold text-gray-900 underline-offset-4 group-hover:underline`}>{s.name}</span>
                                        <span className="mt-1 block text-gray-700">{s.text}</span>
                                    </span>
                                    <span className="text-sm font-semibold text-amber-800">{days === 0 ? "" : `em ${days} dias`}</span>
                                </Link>
                            </li>
                        );
                    })}
                </ol>
            </section>

            <RelatedLinks
                heading="Continue estudando"
                links={[
                    { href: "/guia-liturgico", label: "Guia litúrgico", text: "A função de cada canto da Missa." },
                    { href: "/formacao-liturgica/simbolos-da-liturgia", label: "Símbolos da Liturgia", text: "As cores e os sinais de cada celebração." },
                    { href: "/formacao-liturgica", label: "Mais temas", text: "Celebrações do ano e outros assuntos." },
                ]}
            />
        </div>
    );
}
