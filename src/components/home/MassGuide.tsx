"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { COLORS, SEASONS, type SeasonKey } from "@/lib/liturgia";

interface Part {
    key: string;
    label: string;
    /** Texto do link, quando "Cantos de ..." não soa bem. */
    anchor?: string;
    text: string;
    /** Observação que depende do tempo litúrgico (em vermelho, como as rubricas do Missal). */
    rubric?: Partial<Record<SeasonKey, string>>;
}

interface Rite {
    id: string;
    name: string;
    parts: Part[];
}

const RITES: Rite[] = [
    {
        id: "ritos-iniciais",
        name: "Ritos Iniciais",
        parts: [
            { key: "entrada", label: "Entrada", text: "Acompanha a procissão, reúne a assembleia e a introduz no mistério do tempo ou da festa." },
            { key: "ato-penitencial", anchor: "Cantos do ato penitencial", label: "Ato Penitencial", text: "A comunidade reconhece os seus pecados e pede a misericórdia do Senhor." },
            {
                key: "gloria", anchor: "Cantos do Glória",
                label: "Glória",
                text: "Hino antigo de louvor ao Pai e ao Cordeiro.",
                rubric: {
                    advento: "Omitido nos domingos do Advento. Canta-se nas solenidades e festas, como a Imaculada Conceição.",
                    quaresma: "Omitido nos domingos da Quaresma. Canta-se nas solenidades e festas.",
                },
            },
        ],
    },
    {
        id: "liturgia-da-palavra",
        name: "Liturgia da Palavra",
        parts: [
            { key: "salmo", anchor: "Salmos", label: "Salmo", text: "Resposta orante à primeira leitura. O texto é o do Lecionário do dia." },
            {
                key: "aclamacao",
                label: "Aclamação",
                text: "A assembleia acolhe o Senhor que vai falar no Evangelho.",
                rubric: { quaresma: "Na Quaresma não se canta o Aleluia." },
            },
        ],
    },
    {
        id: "liturgia-eucaristica",
        name: "Liturgia Eucarística",
        parts: [
            { key: "ofertorio", label: "Ofertório", text: "Acompanha a procissão das oferendas e a preparação do altar." },
            { key: "santo", anchor: "Cantos do Santo", label: "Santo", text: "Dentro da Oração Eucarística, a assembleia se une aos anjos e santos." },
            { key: "amem", anchor: "Améns cantados", label: "Amém", text: "O povo confirma a grande doxologia que encerra a Oração Eucarística." },
            { key: "cordeiro", anchor: "Cantos do Cordeiro", label: "Cordeiro", text: "Acompanha a fração do pão." },
            { key: "comunhao", label: "Comunhão", text: "Expressa a união e a alegria dos que se aproximam para comungar." },
            { key: "pos-comunhao", label: "Pós-Comunhão", text: "Canto de ação de graças, opcional, depois de distribuída a comunhão." },
        ],
    },
    {
        id: "ritos-finais",
        name: "Ritos Finais",
        parts: [{ key: "final", anchor: "Cantos finais", label: "Final", text: "Acompanha a saída, no envio da comunidade para a missão." }],
    },
];

const ORDER: SeasonKey[] = ["advento", "natal", "tempo-comum", "quaresma", "pascoa"];

const title = "font-[family-name:var(--font-titulo)]";

export default function MassGuide({ initialSeason }: { initialSeason: SeasonKey }) {
    const [season, setSeason] = useState<SeasonKey>(initialSeason);
    const [activeRite, setActiveRite] = useState(RITES[0].id);
    const container = useRef<HTMLDivElement>(null);
    const color = COLORS[SEASONS[season].color];

    // Destaca no índice o momento da Missa que está no meio da tela.
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && setActiveRite(e.target.id)),
            { rootMargin: "-45% 0px -50% 0px" }
        );
        container.current?.querySelectorAll("[data-rite]").forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    return (
        <section id="roteiro" aria-labelledby="titulo-roteiro" className="scroll-mt-6">
            <h2 id="titulo-roteiro" className={`${title} text-4xl font-bold text-gray-900 md:text-5xl`}>
                Os cantos na ordem da Missa
            </h2>
            <p className="mt-3 max-w-2xl text-lg text-gray-600">
                Escolha o tempo litúrgico e role a página: cada momento leva aos cantos correspondentes.
            </p>

            <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Tempo litúrgico">
                {ORDER.map((key) => {
                    const selected = key === season;
                    return (
                        <button
                            key={key}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => setSeason(key)}
                            className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
                                selected ? "text-white" : "border-gray-300 bg-white text-gray-700 hover:border-gray-500"
                            }`}
                            style={selected ? { backgroundColor: color.strong, borderColor: color.strong } : undefined}
                        >
                            {SEASONS[key].label}
                        </button>
                    );
                })}
            </div>

            <div className="mt-8 grid gap-8 md:grid-cols-[15rem_1fr]">
                <nav aria-label="Momentos da Missa" className="hidden self-start md:sticky md:top-8 md:block">
                    <ol className="space-y-1">
                        {RITES.map((rite) => {
                            const active = rite.id === activeRite;
                            return (
                                <li key={rite.id}>
                                    <a
                                        href={`#${rite.id}`}
                                        aria-current={active ? "step" : undefined}
                                        className={`${title} block border-l-4 py-2 pl-4 text-xl transition-all ${
                                            active ? "font-bold" : "border-gray-200 text-gray-500 hover:text-gray-900"
                                        }`}
                                        style={active ? { borderColor: color.strong, color: color.strong } : undefined}
                                    >
                                        {rite.name}
                                    </a>
                                </li>
                            );
                        })}
                    </ol>
                    <Link href={`/${season}`} className="mt-5 block pl-5 text-sm font-semibold underline underline-offset-4">
                        Todas as partes {SEASONS[season].ofSeason}
                    </Link>
                </nav>

                <div ref={container} className="space-y-6">
                    {RITES.map((rite) => (
                        <div
                            key={rite.id}
                            id={rite.id}
                            data-rite
                            className="scroll-mt-6 rounded-3xl p-5 transition-colors duration-500 md:p-8"
                            style={{ backgroundColor: color.soft }}
                        >
                            <h3 className={`${title} text-2xl font-bold`} style={{ color: color.strong }}>
                                {rite.name}
                            </h3>
                            <ol className="mt-4 space-y-3">
                                {rite.parts.map((part) => (
                                    <li key={part.key}>
                                        <Link
                                            href={`/${season}/${part.key}`}
                                            className="group block rounded-2xl bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600 motion-reduce:hover:translate-y-0"
                                        >
                                            <span className="flex flex-wrap items-baseline justify-between gap-x-4">
                                                <span className={`${title} text-2xl font-semibold text-gray-900`}>{part.label}</span>
                                                <span className="text-sm font-semibold group-hover:underline" style={{ color: color.strong }}>
                                                    {part.anchor ?? `Cantos de ${part.label.toLowerCase()}`} {SEASONS[season].inSeason}
                                                </span>
                                            </span>
                                            <span className="mt-1 block text-gray-600">{part.text}</span>
                                            {part.rubric?.[season] && (
                                                <span className="mt-2 block text-sm font-medium text-red-700">{part.rubric[season]}</span>
                                            )}
                                        </Link>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
