import Link from "next/link";
import {
    COR_ESTILO, COR_ROTULO, bySlug, cicloAtual, dataExtensa, diasEntre, hojeISO,
    linkPalavraDoDia, ocorrenciaNoDia, proximas, type Ciclo, type Celebracao, type Leitura,
} from "@/lib/leituras";

function Tile({ rotulo, valor }: { rotulo: string; valor: string }) {
    return (
        <div className="rounded-2xl border border-gray-200 bg-white p-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-500">{rotulo}</p>
            <p className="mt-1 font-[family-name:var(--font-titulo)] text-xl font-bold leading-snug text-[#16264a]">
                {valor}
            </p>
        </div>
    );
}

export function Leituras({ l }: { l: Leitura }) {
    return (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Tile rotulo="1ª Leitura" valor={l.primeira} />
            <Tile rotulo="Salmo" valor={l.salmo} />
            <Tile rotulo="2ª Leitura" valor={l.segunda} />
            <Tile rotulo="Evangelho" valor={l.evangelho} />
        </div>
    );
}

/** Mostra a liturgia de hoje; se hoje não houver celebração cadastrada, a próxima. */
export default function LiturgiaDoDia({ compact = false, now }: { compact?: boolean; now?: Date }) {
    const hoje = hojeISO(now);
    const oc = ocorrenciaNoDia(hoje);
    const alvo = oc ?? proximas(hoje, 1)[0];
    if (!alvo) return null;

    const c = bySlug(alvo.slug) as Celebracao;
    const ciclo: Ciclo = alvo.ciclo;
    const l = c.leituras[ciclo] as Leitura;
    const ehHoje = alvo.data === hoje;
    const dias = diasEntre(hoje, alvo.data);
    const cor = COR_ESTILO[c.cor];
    const atual = cicloAtual(hoje);

    return (
        <section
            aria-labelledby="liturgia-dia"
            className="mx-auto max-w-6xl overflow-hidden rounded-3xl border border-gray-200 bg-[#fafaf9]"
        >
            <div className={`h-2 ${cor.bar}`} aria-hidden />
            <div className="space-y-5 p-6 md:p-8">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#16264a] px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                        {ehHoje ? "Liturgia de hoje" : dias === 1 ? "Liturgia de amanhã" : `Próxima celebração · em ${dias} dias`}
                    </span>
                    <span className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${cor.chip}`}>
                        Cor litúrgica: {COR_ROTULO[c.cor]}
                    </span>
                    {c.ciclico && (
                        <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">
                            Ano {ciclo}
                        </span>
                    )}
                </div>

                <div>
                    <h2 id="liturgia-dia" className="font-[family-name:var(--font-titulo)] text-3xl font-bold leading-tight text-[#16264a] md:text-4xl">
                        {c.nome}
                    </h2>
                    <p className="mt-1 capitalize text-gray-600">{dataExtensa(alvo.data)}</p>
                </div>

                <Leituras l={l} />

                <p className="max-w-3xl text-lg leading-relaxed text-gray-700">{l.tema}</p>

                <div className="flex flex-wrap items-center gap-3">
                    <a
                        href={linkPalavraDoDia(alvo.data)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full bg-amber-400 px-5 py-2.5 font-semibold text-[#16264a] transition hover:bg-amber-300"
                    >
                        Ler os textos completos
                    </a>
                    <Link
                        href={`/liturgia-diaria/${c.slug}`}
                        className="rounded-full border border-gray-300 px-5 py-2.5 font-semibold text-[#16264a] hover:border-amber-400 hover:bg-amber-50"
                    >
                        Anos A, B e C
                    </Link>
                    <Link
                        href={`/${c.tempo}`}
                        className="rounded-full border border-gray-300 px-5 py-2.5 font-semibold text-[#16264a] hover:border-amber-400 hover:bg-amber-50"
                    >
                        Cantos para esta celebração
                    </Link>
                </div>

                {!compact && (
                    <p className="text-sm text-gray-500">
                        Ano litúrgico em curso: <strong>Ano {atual.ciclo}</strong>. Textos completos: Vatican News, “Palavra do dia”.
                    </p>
                )}
                {!ehHoje && (
                    <p className="text-sm text-gray-600">
                        Hoje não há celebração cadastrada aqui.{" "}
                        <a
                            href={linkPalavraDoDia(hoje)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-amber-800 underline underline-offset-2"
                        >
                            Veja as leituras de hoje na Palavra do dia
                        </a>
                        .
                    </p>
                )}
            </div>
        </section>
    );
}
