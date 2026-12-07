import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Leituras } from "@/components/liturgia/LiturgiaDoDia";
import {
    CELEBRACOES, COR_ESTILO, COR_ROTULO, TEMPO_ROTULO, bySlug, dataExtensa, hojeISO, linkPalavraDoDia, proximasDe,
    type Ciclo,
} from "@/lib/leituras";

export const revalidate = 86400;
export const dynamicParams = false;

export function generateStaticParams() {
    return CELEBRACOES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const c = bySlug(slug);
    if (!c) return {};
    const url = `https://cantosjsm.com.br/liturgia-diaria/${c.slug}`;
    const anos = (["A", "B", "C"] as const).filter((a) => c.leituras[a]);
    const rotuloAnos = c.ciclico ? (anos.length === 3 ? "anos A, B e C" : `ano${anos.length > 1 ? "s" : ""} ${anos.join(" e ")}`) : "";
    const title = c.ciclico
        ? `Leituras: ${c.nome}, ${rotuloAnos} | CantosJSM`
        : `Leituras: ${c.nome} | CantosJSM`;
    const description = c.ciclico
        ? `Primeira leitura, salmo, segunda leitura e Evangelho: ${c.nome}, ${rotuloAnos}, com a cor litúrgica e a data da próxima celebração.`
        : `Primeira leitura, salmo, segunda leitura e Evangelho de ${c.nome}, com a cor litúrgica e a data da próxima celebração.`;
    return {
        title: { absolute: title },
        description,
        alternates: { canonical: url },
        openGraph: { title, description, url, siteName: "CantosJSM", type: "article", locale: "pt_BR" },
        twitter: { card: "summary_large_image", title, description },
    };
}

export default async function CelebracaoPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const c = bySlug(slug);
    if (!c) notFound();

    const hoje = hojeISO();
    const prox = proximasDe(c.slug, hoje, 3);
    const i = CELEBRACOES.findIndex((x) => x.slug === c.slug);
    const anterior = CELEBRACOES[i - 1];
    const seguinte = CELEBRACOES[i + 1];
    const todos: Ciclo[] = ["A", "B", "C"];
    const anos: Ciclo[] = c.ciclico ? todos.filter((a) => c.leituras[a]) : ["A"];
    const faltam: Ciclo[] = c.ciclico ? todos.filter((a) => !c.leituras[a]) : [];
    const cor = COR_ESTILO[c.cor];

    return (
        <>
            <header className="bg-[#16264a] text-white">
                <div className="mx-auto max-w-5xl px-6 py-14 md:py-20">
                    <nav aria-label="Você está em" className="mb-6 text-sm text-white/60">
                        <Link href="/" className="hover:text-amber-300">Início</Link>
                        <span aria-hidden> / </span>
                        <Link href="/liturgia-diaria" className="hover:text-amber-300">Liturgia Diária</Link>
                        <span aria-hidden> / </span>
                        <span className="text-white/80">{c.nome}</span>
                    </nav>
                    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">Liturgia da Palavra</p>
                    <h1 className="font-[family-name:var(--font-titulo)] text-4xl font-bold leading-tight md:text-5xl">
                        {c.ciclico ? `Leituras do ${c.nome}` : c.nome}
                    </h1>
                    <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/80">{c.intro}</p>
                    <p className="mt-4">
                        <span className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${cor.chip}`}>
                            Cor litúrgica: {COR_ROTULO[c.cor]}
                        </span>
                    </p>
                </div>
            </header>

            <div className="mx-auto max-w-5xl space-y-8 px-6 py-10 md:py-14">
                {anos.map((a) => {
                    const l = c.leituras[a]!;
                    return (
                        <section key={a} aria-labelledby={`ano-${a}`} className="space-y-4 rounded-3xl border border-gray-200 bg-[#fafaf9] p-6 md:p-8">
                            <h2 id={`ano-${a}`} className="font-[family-name:var(--font-titulo)] text-2xl font-bold text-[#16264a]">
                                {c.ciclico ? `Ano ${a}` : "Leituras"}
                            </h2>
                            <Leituras l={l} />
                            <p className="leading-relaxed text-gray-700">{l.tema}</p>
                        </section>
                    );
                })}

                {faltam.length > 0 && (
                    <p className="rounded-2xl border border-dashed border-gray-300 bg-white p-4 text-sm text-gray-600">
                        {faltam.length === 1 ? "Ano" : "Anos"} {faltam.join(" e ")}: em preparação. Enquanto isso, use o link “Textos completos” da data.
                    </p>
                )}

                <section className="rounded-3xl border border-gray-200 bg-white p-6 md:p-8">
                    <h2 className="font-[family-name:var(--font-titulo)] text-xl font-bold text-[#16264a]">Quando será?</h2>
                    <ul className="mt-3 space-y-3">
                        {prox.map((o) => (
                            <li key={o.data} className="flex flex-wrap items-center justify-between gap-2">
                                <span className="capitalize text-gray-800">
                                    {dataExtensa(o.data)}
                                    {c.ciclico ? ` · Ano ${o.ciclo}` : ""}
                                </span>
                                <a
                                    href={linkPalavraDoDia(o.data)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm font-semibold text-amber-800 underline underline-offset-2"
                                >
                                    Textos completos
                                </a>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-4 text-sm text-gray-500">
                        Citações conforme o Lecionário. Para ler os textos, use o link “Textos completos” (Vatican News, Palavra do dia).
                    </p>
                </section>

                <section className="rounded-3xl border border-gray-200 bg-white p-6 md:p-8">
                    <h2 className="font-[family-name:var(--font-titulo)] text-xl font-bold text-[#16264a]">Continue por aqui</h2>
                    <div className="mt-4 flex flex-wrap gap-2">
                        <Link href={`/${c.tempo}`} className="rounded-full bg-amber-400 px-5 py-2.5 font-semibold text-[#16264a] hover:bg-amber-300">
                            Cantos: {TEMPO_ROTULO[c.tempo]}
                        </Link>
                        {anterior && (
                            <Link href={`/liturgia-diaria/${anterior.slug}`} className="rounded-full border border-gray-300 px-5 py-2.5 font-semibold text-[#16264a] hover:border-amber-400 hover:bg-amber-50">
                                ← {anterior.nome}
                            </Link>
                        )}
                        {seguinte && (
                            <Link href={`/liturgia-diaria/${seguinte.slug}`} className="rounded-full border border-gray-300 px-5 py-2.5 font-semibold text-[#16264a] hover:border-amber-400 hover:bg-amber-50">
                                {seguinte.nome} →
                            </Link>
                        )}
                        <Link href="/liturgia-diaria" className="rounded-full border border-gray-300 px-5 py-2.5 font-semibold text-[#16264a] hover:border-amber-400 hover:bg-amber-50">
                            Liturgia Diária
                        </Link>
                    </div>
                </section>
            </div>
        </>
    );
}
