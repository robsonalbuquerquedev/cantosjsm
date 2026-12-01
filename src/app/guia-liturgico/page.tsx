import type { Metadata } from "next";
import Link from "next/link";
import PageIndex from "@/components/guias/PageIndex";
import { RelatedLinks } from "@/components/institucional/Blocks";
import { COLORS, SEASONS, currentSegment, todayInBrazil, type SeasonKey } from "@/lib/liturgia";

// Atualiza a cada hora para os links acompanharem o tempo litúrgico.
export const revalidate = 3600;

const siteUrl = "https://cantosjsm.com.br";
const url = `${siteUrl}/guia-liturgico`;
const name = "Guia Litúrgico: os cantos da Missa e quando usar";
const description =
    "Entenda a função de cada canto da Missa, da entrada ao canto final, e saiba como escolher músicas adequadas para cada tempo litúrgico.";
const image = { url: `${siteUrl}/og-guia-liturgico.png`, width: 1200, height: 630, alt: "Guia Litúrgico - CantosJSM" };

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
const text = "text-lg leading-relaxed text-gray-800";
const textLink =
    "font-semibold text-amber-800 underline decoration-amber-400 decoration-2 underline-offset-4 hover:text-amber-700";

/** Cantos na ordem em que acontecem na Missa. `key` é o trecho do endereço de cada parte. */
const rites = [
    {
        name: "Ritos Iniciais",
        parts: [
            { key: "entrada", name: "Canto de Entrada", text: "acolhe a assembleia, acompanha a procissão inicial e introduz o tema da celebração." },
            { key: "ato-penitencial", name: "Ato Penitencial", text: "ajuda a comunidade a reconhecer sua fragilidade e pedir perdão, preparando o coração para a Palavra e a mesa." },
            { key: "gloria", name: "Glória", text: "é um hino de louvor, dirigido a Deus, rezado ou cantado nos domingos (exceto Quaresma e Advento), nas solenidades e nas festas." },
        ],
    },
    {
        name: "Liturgia da Palavra",
        parts: [
            { key: "salmo", name: "Salmo Responsorial", text: "é parte da Liturgia da Palavra e deve ser, preferencialmente, cantado, com resposta da assembleia." },
            { key: "aclamacao", name: "Aclamação ao Evangelho", text: "canto alegre que prepara a comunidade para ouvir o próprio Cristo falando no Evangelho." },
        ],
    },
    {
        name: "Liturgia Eucarística",
        parts: [
            { key: "ofertorio", name: "Ofertório", text: "acompanha a preparação das oferendas, falando de entrega, oferta, serviço e gratidão." },
            { key: "santo", name: "Santo", text: "faz parte do centro da oração eucarística, é um canto de adoração que une Céu e Terra em louvor." },
            { key: "amem", name: "Amém final da Oração Eucarística", text: "é a resposta forte e convencida da assembleia: “Assim seja!”, confirmando a oração do sacerdote." },
            { key: "cordeiro", name: "Cordeiro de Deus", text: "acompanha o gesto da fração do pão e prepara para a comunhão." },
            { key: "comunhao", name: "Canto de Comunhão", text: "favorece a oração e a unidade durante a fila de comunhão, com clima de intimidade e agradecimento." },
        ],
    },
    {
        name: "Ritos Finais",
        parts: [
            { key: "final", name: "Canto Final", text: "não faz parte estrita do rito, mas é costume em muitas comunidades; pode ser um envio ou um canto mariano." },
        ],
    },
];

const seasons: { key: SeasonKey; text: string }[] = [
    { key: "advento", text: "Tempo de espera e preparação. Cantos que falam de esperança, vigilância, promessa de salvação." },
    { key: "natal", text: "Celebra a encarnação do Filho de Deus. Cantos de alegria, luz, louvor pelo nascimento de Jesus." },
    { key: "quaresma", text: "Tempo de conversão, sobriedade e misericórdia. O “Glória” é omitido nos domingos e evitam-se cantos muito festivos; preferem-se melodias mais simples e recolhidas." },
    { key: "pascoa", text: "Centro da fé cristã. Tempo de grande alegria, vitória sobre a morte, vida nova em Cristo. Cantos fortes de ressurreição." },
    { key: "tempo-comum", text: "Tempo do dia a dia com Jesus. Cantos que falam de seguimento, Reino de Deus, vida em comunidade." },
];

export default function GuiaLiturgicoPage() {
    const season = SEASONS[currentSegment(todayInBrazil()).season];
    // No Advento e na Quaresma o Glória não é cantado aos domingos.
    const noGloria = season.key === "advento" || season.key === "quaresma";

    return (
        <div className="space-y-12 md:space-y-20">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <header className="rounded-3xl px-5 py-10 text-white md:px-12 md:py-14" style={{ backgroundColor: COLORS[season.color].deep }}>
                <h1 className={`${title} text-4xl font-bold leading-[1.05] md:text-7xl`}>Entendendo os Cantos da Missa</h1>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">
                    Este guia foi preparado para ajudar ministérios de música, grupos de jovens e comunidades a compreender
                    melhor a função de cada canto na celebração e escolher músicas com mais consciência litúrgica.
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <a href="#quando-usar" className="rounded-xl bg-amber-400 px-6 py-3 text-center font-semibold text-gray-900 transition-colors hover:bg-amber-300">
                        Ver os cantos na ordem da Missa
                    </a>
                    <Link href={`/${season.key}`} className="rounded-xl border border-white/40 px-6 py-3 text-center font-semibold transition-colors hover:bg-white/10">
                        Cantos {season.ofSeason}
                    </Link>
                </div>
            </header>

            <PageIndex
                items={[
                    { id: "canto-de-entrada", label: "Canto de Entrada" },
                    { id: "quando-usar", label: "Quando usar cada canto" },
                    { id: "salmo-responsorial", label: "Salmo Responsorial" },
                    { id: "aclamacao-ofertorio", label: "Aclamação e Ofertório" },
                    { id: "tempos-liturgicos", label: "Tempos litúrgicos" },
                ]}
            />

            <article id="canto-de-entrada" className="scroll-mt-20 grid gap-4 md:grid-cols-[1fr_2fr] md:gap-12">
                <h2 className={heading}>O que é o Canto de Entrada?</h2>
                <div className="max-w-2xl space-y-4">
                    <p className={text}>
                        O Canto de Entrada é o primeiro momento musical da missa. Ele não é apenas “a primeira música”, mas
                        um convite para que a assembleia se una e entre, de fato, na celebração. Acompanha a procissão de
                        entrada e ajuda a comunidade a passar do “cotidiano” para o “mistério” que será celebrado.
                    </p>
                    <p className={text}>
                        Por isso, costuma ser um canto de acolhida, esperança e alegria, que fala de caminhar com Deus,
                        reunir o povo, iniciar a celebração e louvar o Senhor. Não é o momento ideal para cantos muito
                        meditativos ou de adoração profunda: aqui a Igreja está “chegando” e se reunindo.
                    </p>
                    <p>
                        <Link href={`/${season.key}/entrada`} className={textLink}>
                            Ver cantos de entrada {season.ofSeason}
                        </Link>
                    </p>
                </div>
            </article>

            <article id="quando-usar" className="scroll-mt-20">
                <h2 className={heading}>Quando usar cada canto na missa?</h2>
                <p className={`${text} mt-4 max-w-2xl`}>
                    Cada canto da missa tem um momento próprio e uma função específica. Entender isso ajuda o ministério de
                    música a não escolher “apenas pela beleza”, mas também pela coerência litúrgica.
                </p>

                <div className="mt-8 divide-y divide-gray-200 border-y border-gray-200">
                    {rites.map((rite) => (
                        <section key={rite.name} className="grid gap-4 py-8 md:grid-cols-[1fr_2fr] md:gap-12">
                            <h3 className={`${title} text-2xl font-bold text-amber-700`}>{rite.name}</h3>
                            <ul className="space-y-3">
                                {rite.parts.map((part) => (
                                    <li key={part.key} className="rounded-2xl border border-gray-200 bg-white p-5">
                                        <p className="leading-relaxed text-gray-700">
                                            <strong className="text-gray-900">{part.name}:</strong> {part.text}
                                        </p>
                                        {part.key === "gloria" && noGloria ? (
                                            <p className="mt-2 font-semibold text-gray-900">
                                                Estamos {season.inSeason}: o Glória não é cantado nos domingos.
                                            </p>
                                        ) : (
                                            <Link href={`/${season.key}/${part.key}`} className={`${textLink} mt-2 inline-block`}>
                                                Ver cantos<span className="sr-only"> para {part.name}</span> {season.ofSeason}
                                            </Link>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </section>
                    ))}
                </div>
            </article>

            <article id="salmo-responsorial" className="scroll-mt-20 grid gap-4 md:grid-cols-[1fr_2fr] md:gap-12">
                <h2 className={heading}>Qual a função do Salmo Responsorial?</h2>
                <div className="max-w-2xl space-y-4">
                    <p className={text}>
                        O Salmo Responsorial é parte da Liturgia da Palavra, e não apenas “uma música entre as leituras”.
                        Ele é a resposta orante do povo à primeira leitura, normalmente retirada do Antigo Testamento.
                    </p>
                    <p className={text}>
                        Por isso, o salmo é normalmente o indicado no Lecionário, e outros cantos ou hinos não o
                        substituem. É importante que a assembleia participe ativamente por meio do refrão. Melodias simples ajudam
                        o povo a responder com mais segurança e oração.
                    </p>
                    <p className="text-sm text-gray-600">Instrução Geral do Missal Romano, nn. 57 e 61.</p>
                </div>
            </article>

            <article id="aclamacao-ofertorio" className="scroll-mt-20">
                <h2 className={heading}>Diferença entre Aclamação e Ofertório</h2>
                <p className={`${text} mt-4 max-w-2xl`}>
                    Embora ambos sejam cantos importantes, a Aclamação ao Evangelho e o Canto de Ofertório têm funções bem
                    diferentes na missa.
                </p>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                    <div className="rounded-3xl border border-gray-200 bg-white p-6">
                        <h3 className={`${title} text-2xl font-bold text-amber-700`}>Aclamação ao Evangelho</h3>
                        <p className="mt-3 leading-relaxed text-gray-800">
                            É um canto breve, alegre e dinâmico, que prepara a assembleia para ouvir o Evangelho.
                            Normalmente é um “Aleluia” (exceto na Quaresma, quando se usa outra aclamação). O foco aqui é a
                            Palavra de Cristo que será proclamada.
                        </p>
                    </div>
                    <div className="rounded-3xl border border-gray-200 bg-white p-6">
                        <h3 className={`${title} text-2xl font-bold text-amber-700`}>Ofertório</h3>
                        <p className="mt-3 leading-relaxed text-gray-800">
                            Acontece depois da Oração dos Fiéis, quando se apresentam pão, vinho e ofertas. O canto de
                            ofertório fala de entrega, doação, serviço, gratidão, gesto de oferecer a própria vida com os
                            dons colocados no altar.
                        </p>
                    </div>
                </div>
            </article>

            <article id="tempos-liturgicos" className="scroll-mt-20">
                <h2 className={heading}>Como escolher os cantos para cada tempo litúrgico?</h2>
                <p className={`${text} mt-4 max-w-2xl`}>
                    A Igreja vive ao longo do ano diferentes tempos litúrgicos, e cada um deles tem um “clima espiritual”
                    próprio. Os cantos devem ajudar a expressar esse clima:
                </p>
                <ul className="mt-6 grid gap-4 md:grid-cols-6">
                    {seasons.map((item, index) => (
                        <li key={item.key} className={index < 3 ? "md:col-span-2" : "md:col-span-3"}>
                            <Link
                                href={`/${item.key}`}
                                aria-current={item.key === season.key ? "date" : undefined}
                                className="group block h-full rounded-3xl border border-t-8 border-gray-200 bg-white p-6 transition-colors hover:bg-amber-50"
                                style={{ borderTopColor: COLORS[SEASONS[item.key].color].strong }}
                            >
                                <span className={`${title} block text-2xl font-bold text-gray-900 underline-offset-4 group-hover:underline`}>
                                    {SEASONS[item.key].label}
                                    {item.key === season.key && (
                                        <span className="ml-2 rounded-full bg-amber-400 px-2.5 py-0.5 align-middle font-sans text-sm">Agora</span>
                                    )}
                                </span>
                                <span className="mt-2 block leading-relaxed text-gray-700">{item.text}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
                <p className={`${text} mt-6 max-w-2xl`}>
                    Ao escolher os cantos, vale sempre olhar as leituras do dia, o tempo litúrgico e a realidade da
                    comunidade. O objetivo não é “fazer um show”, mas ajudar o povo a rezar melhor.
                </p>
            </article>

            <p className={`${title} rounded-3xl border border-amber-200 bg-amber-50 px-6 py-10 text-center text-2xl font-semibold leading-snug text-gray-900 md:px-16 md:text-3xl`}>
                Que este guia ajude seu ministério a servir com mais consciência, unidade e amor à liturgia. A música é um
                serviço precioso na Igreja — e quem canta bem, reza duas vezes.
            </p>

            <RelatedLinks
                heading="Continue se formando"
                links={[
                    {
                        href: "/formacao-liturgica/canto-liturgico-vs-canto-religioso",
                        label: "Canto litúrgico ou religioso?",
                        text: "Entenda a diferença antes de montar o repertório.",
                    },
                    { href: "/formacao-liturgica", label: "Formação litúrgica", text: "Para entender o que se celebra e cantar com sentido." },
                    { href: "/guia-do-rosario", label: "Guia do Rosário", text: "Para rezar sozinho ou em grupo, mistério por mistério." },
                ]}
            />
        </div>
    );
}
