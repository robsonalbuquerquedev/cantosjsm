import type { Metadata } from "next";
import Link from "next/link";
import LiturgiaDoDia from "@/components/liturgia/LiturgiaDoDia";
import {
    CELEBRACOES, bySlug, cicloAtual, dataCurta, hojeISO, linkPalavraDoDia, proximas,
} from "@/lib/leituras";

export const revalidate = 3600;

const url = "https://cantosjsm.com.br/liturgia-diaria";
const title = "Liturgia Diária: leituras do dia, do domingo e das festas | CantosJSM";
const description =
    "Veja a primeira leitura, o salmo, a segunda leitura e o Evangelho do dia, com a cor litúrgica e o ano A, B ou C. Domingos e festas do Advento ao Pentecostes, com link para o texto completo.";

export const metadata: Metadata = {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "CantosJSM", type: "website", locale: "pt_BR" },
    twitter: { card: "summary_large_image", title, description },
};

const FAQ = [
    {
        q: "O que são os anos A, B e C?",
        a: "É o ciclo de três anos das leituras dos domingos. Em cada ano lemos sobretudo um Evangelho: Mateus no Ano A, Marcos no Ano B e Lucas no Ano C. João aparece nos três, em especial no Tempo da Páscoa.",
    },
    {
        q: "Quando muda o ano litúrgico?",
        a: "No 1º Domingo do Advento. Por isso, o ano civil e o ano litúrgico não coincidem: o Advento de 2026, por exemplo, abre o Ano B.",
    },
    {
        q: "Por que o Salmo vem entre as leituras?",
        a: "O Salmo responsorial é a resposta da assembleia à Palavra proclamada. Ele é cantado ou rezado e faz parte da Liturgia da Palavra, não é um simples intervalo.",
    },
    {
        q: "Todo dia tem segunda leitura?",
        a: "Não. A segunda leitura é proclamada nos domingos e nas solenidades. Nos dias de semana, geralmente há uma leitura, o Salmo e o Evangelho.",
    },
];

export default function LiturgiaDiariaPage() {
    const hoje = hojeISO();
    const atual = cicloAtual(hoje);
    const prox = proximas(hoje, 6, false);

    return (
        <>
            <header className="bg-[#16264a] text-white">
                <div className="mx-auto max-w-5xl px-6 py-14 md:py-20">
                    <nav aria-label="Você está em" className="mb-6 text-sm text-white/60">
                        <Link href="/" className="hover:text-amber-300">Início</Link>
                        <span aria-hidden> / </span>
                        <span className="text-white/80">Liturgia Diária</span>
                    </nav>
                    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">Liturgia da Palavra</p>
                    <h1 className="font-[family-name:var(--font-titulo)] text-4xl font-bold leading-tight md:text-5xl">
                        Liturgia Diária
                    </h1>
                    <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/80">
                        Primeira leitura, Salmo, segunda leitura e Evangelho, de acordo com o dia e o tempo litúrgico, para
                        preparar a Missa e escolher os cantos com a Palavra em mente.
                    </p>
                </div>
            </header>

            <div className="mx-auto max-w-5xl space-y-12 px-6 py-10 md:py-14">
                <LiturgiaDoDia />

                <section aria-labelledby="prox">
                    <h2 id="prox" className="mb-4 font-[family-name:var(--font-titulo)] text-2xl font-bold text-[#16264a]">
                        Próximos domingos e festas
                    </h2>
                    <ul className="grid gap-3 sm:grid-cols-2">
                        {prox.map((o) => {
                            const c = bySlug(o.slug)!;
                            const l = c.leituras[o.ciclo]!;
                            return (
                                <li key={o.data} className="rounded-2xl border border-gray-200 bg-white p-5">
                                    <p className="text-xs font-semibold uppercase tracking-widest text-amber-800">
                                        {dataCurta(o.data)}{c.ciclico ? ` · Ano ${o.ciclo}` : ""}
                                    </p>
                                    <Link href={`/liturgia-diaria/${c.slug}`} className="mt-1 block font-[family-name:var(--font-titulo)] text-xl font-bold text-[#16264a] hover:underline">
                                        {c.nome}
                                    </Link>
                                    <p className="mt-1 text-sm text-gray-600">Evangelho: {l.evangelho}</p>
                                    <a
                                        href={linkPalavraDoDia(o.data)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-2 inline-block text-sm font-semibold text-amber-800 underline underline-offset-2"
                                    >
                                        Textos completos
                                    </a>
                                </li>
                            );
                        })}
                    </ul>
                </section>

                <section aria-labelledby="todas">
                    <h2 id="todas" className="mb-4 font-[family-name:var(--font-titulo)] text-2xl font-bold text-[#16264a]">
                        Todas as celebrações, nos três anos
                    </h2>
                    <div className="flex flex-wrap gap-2">
                        {CELEBRACOES.map((c) => (
                            <Link
                                key={c.slug}
                                href={`/liturgia-diaria/${c.slug}`}
                                className="rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-[#16264a] hover:border-amber-400 hover:bg-amber-50"
                            >
                                {c.nome}
                            </Link>
                        ))}
                    </div>
                    <p className="mt-3 text-sm text-gray-600">
                        Reunimos os domingos e as festas do Advento, do Natal, da Quaresma e da Páscoa. Os anos A e C
                        das celebrações que ainda não os têm, e o Tempo Comum, serão acrescentados aos poucos, sempre antes de chegarem.
                    </p>
                </section>

                <section aria-labelledby="faq" className="rounded-3xl border border-gray-200 bg-white p-6 md:p-8">
                    <h2 id="faq" className="mb-1 font-[family-name:var(--font-titulo)] text-2xl font-bold text-[#16264a]">
                        Como funcionam as leituras
                    </h2>
                    <p className="mb-4 text-gray-600">
                        Estamos no <strong>Ano {atual.ciclo}</strong>, que vai do Advento de {atual.anoLit} ao fim do ano litúrgico.
                    </p>
                    <div className="space-y-4">
                        {FAQ.map((f) => (
                            <div key={f.q}>
                                <h3 className="font-semibold text-[#16264a]">{f.q}</h3>
                                <p className="mt-1 leading-relaxed text-gray-700">{f.a}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="rounded-3xl border border-gray-200 bg-white p-6 md:p-8">
                    <h2 className="font-[family-name:var(--font-titulo)] text-xl font-bold text-[#16264a]">
                        Da Palavra ao canto
                    </h2>
                    <p className="mt-2 leading-relaxed text-gray-700">
                        Conhecer as leituras ajuda a escolher o Salmo, a Aclamação ao Evangelho e os cantos que dialogam com a
                        celebração. Continue por aqui:
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                        <Link href="/advento" className="rounded-full bg-amber-400 px-5 py-2.5 font-semibold text-[#16264a] hover:bg-amber-300">Cantos do Advento</Link>
                        <Link href="/natal" className="rounded-full border border-gray-300 px-5 py-2.5 font-semibold text-[#16264a] hover:border-amber-400 hover:bg-amber-50">Cantos do Natal</Link>
                        <Link href="/guia-liturgico" className="rounded-full border border-gray-300 px-5 py-2.5 font-semibold text-[#16264a] hover:border-amber-400 hover:bg-amber-50">Guia Litúrgico</Link>
                        <Link href="/formacao-liturgica" className="rounded-full border border-gray-300 px-5 py-2.5 font-semibold text-[#16264a] hover:border-amber-400 hover:bg-amber-50">Formação Litúrgica</Link>
                    </div>
                </section>
            </div>
        </>
    );
}
