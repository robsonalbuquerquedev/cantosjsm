import type { Metadata } from "next";
import Link from "next/link";
import { RelatedLinks, SingingQuote } from "@/components/institucional/Blocks";

const siteUrl = "https://cantosjsm.com.br";
const url = `${siteUrl}/sobre`;
const name = "Sobre a JSM – Juventude de Santa Maria";
const description =
    "Conheça a Juventude de Santa Maria (JSM) e a história do CantosJSM, criado para ajudar ministérios de música a encontrar cantos para a Missa.";
const image = { url: `${siteUrl}/og-sobre.png`, width: 1200, height: 630, alt: "Sobre o CantosJSM" };

export const metadata: Metadata = {
    title: name, // o layout acrescenta " | CantosJSM"
    description,
    alternates: { canonical: url },
    openGraph: {
        title: `${name} | CantosJSM`,
        description,
        url,
        siteName: "CantosJSM",
        type: "website",
        locale: "pt_BR",
        images: [image],
    },
    twitter: {
        card: "summary_large_image",
        title: `${name} | CantosJSM`,
        description,
        images: [image.url],
    },
};

const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${url}#pagina`,
    url,
    name,
    description,
    inLanguage: "pt-BR",
    isPartOf: { "@id": `${siteUrl}/#site` },
    about: { "@id": `${siteUrl}/#organizacao` },
};

const title = "font-[family-name:var(--font-titulo)]";
const textLink = "font-semibold text-amber-800 underline decoration-amber-400 decoration-2 underline-offset-4 hover:text-amber-700";

const story = [
    {
        heading: "A música na nossa caminhada",
        body: (
            <p>
                Entre nossas atividades, o ministério de música ocupa um lugar especial. Cantamos nas missas, encontros,
                momentos de oração e celebrações que fortalecem a fé e unem a comunidade. Cada canto é uma forma de rezar,
                tocar corações e elevar a alma a Deus.
            </p>
        ),
    },
    {
        heading: "A dificuldade que sentimos",
        body: (
            <p>
                Ao longo da caminhada, percebemos uma dificuldade comum:{" "}
                <em className="rounded bg-amber-100 box-decoration-clone px-1">
                    sempre precisar buscar letras e cantos toda vez que íamos ensaiar
                </em>
                . Isso tomava tempo, gerava desencontros e muitas vezes tornava os encontros menos fluidos.
            </p>
        ),
    },
    {
        heading: "Assim nasceu o CantosJSM",
        body: (
            <p>
                Sentindo essa necessidade na pele, nasceu o <strong>CantosJSM</strong>. Um projeto feito com carinho, por
                quem vive a música litúrgica no cotidiano, para facilitar o acesso aos cantos e apoiar ministérios de
                música do Brasil inteiro — e até mesmo além fronteiras.
            </p>
        ),
    },
    {
        heading: "Para todas as comunidades",
        body: (
            <p>
                Se este espaço é útil para nós, jovens que servem nas celebrações, acreditamos profundamente que também
                será útil para todas as comunidades, grupos e ministérios que dedicam sua voz e seu coração ao canto na
                missa.
            </p>
        ),
    },
];

export default function SobrePage() {
    return (
        <div className="space-y-16 md:space-y-24">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <article>
                <header className="rounded-3xl bg-[#16264a] px-5 py-10 text-white md:px-12 md:py-14">
                    <div className="grid gap-8 md:grid-cols-2 md:items-end md:gap-12">
                        <h1 className={`${title} text-5xl font-bold leading-[1.05] md:text-6xl`}>{name}</h1>
                        <p className="text-lg leading-relaxed text-white/90">
                            A <strong className="font-semibold text-white">JSM – Juventude de Santa Maria</strong> faz parte
                            do carisma das <strong className="font-semibold text-white">Irmãs de Santa Maria</strong>, uma
                            congregação presente em diversos países ao redor do mundo. Somos jovens que buscam viver a fé
                            com alegria, entrega e serviço, inseridos na missão desta família religiosa.
                        </p>
                    </div>
                </header>

                <div className="mt-6 divide-y divide-gray-200 md:mt-10">
                    {story.map((part) => (
                        <section key={part.heading} className="grid gap-3 py-8 md:grid-cols-[1fr_2fr] md:gap-12 md:py-10">
                            <h2 className={`${title} text-2xl font-bold leading-snug text-amber-700 md:text-3xl`}>
                                {part.heading}
                            </h2>
                            <div className="max-w-2xl text-lg leading-relaxed text-gray-800">{part.body}</div>
                        </section>
                    ))}
                </div>
            </article>

            <SingingQuote />

            <RelatedLinks
                heading="O que você encontra aqui"
                links={[
                    {
                        href: "/#roteiro",
                        label: "Cantos para a Missa",
                        text: "Escolha pelo tempo litúrgico e pelo momento da celebração.",
                    },
                    {
                        href: "/guia-liturgico",
                        label: "Guia litúrgico",
                        text: "Para preparar a celebração com mais segurança.",
                    },
                    {
                        href: "/guia-do-rosario",
                        label: "Guia do Rosário",
                        text: "Para rezar sozinho ou em grupo, mistério por mistério.",
                    },
                    {
                        href: "/formacao-liturgica",
                        label: "Formação litúrgica",
                        text: "Para entender o que se celebra e cantar com sentido.",
                    },
                ]}
            />

            <section aria-labelledby="quem-faz" className="rounded-3xl border border-gray-200 bg-white p-6 md:p-10">
                <h2 id="quem-faz" className={`${title} text-3xl font-bold text-gray-900`}>
                    Quem faz o CantosJSM
                </h2>
                <p className="mt-3 max-w-2xl text-lg leading-relaxed text-gray-700">
                    O site foi criado por Robson Albuquerque em parceria com a Juventude de Santa Maria. Conheça também a{" "}
                    <Link href="/agenda-jsm" className={textLink}>
                        agenda da JSM
                    </Link>{" "}
                    e os nossos{" "}
                    <Link href="/agradecimentos" className={textLink}>
                        agradecimentos
                    </Link>
                    .
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <Link
                        href="/contato"
                        className="rounded-xl bg-amber-400 px-6 py-3 text-center font-semibold text-gray-900 transition-colors hover:bg-amber-300"
                    >
                        Falar com a gente
                    </Link>
                    <a
                        href="https://www.instagram.com/juventudesantamaria/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-xl border border-gray-300 px-6 py-3 text-center font-semibold text-gray-900 transition-colors hover:border-amber-500 hover:bg-amber-50"
                    >
                        Seguir a JSM no Instagram
                    </a>
                </div>
            </section>
        </div>
    );
}
