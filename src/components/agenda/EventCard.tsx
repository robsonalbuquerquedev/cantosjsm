import Link from "next/link";
import {
    dataExtensa, estado, horaCurta, linkGoogleAgenda, quando,
    type Compromisso,
} from "@/lib/agenda";

export default function EventCard({
    c, now, destaque = false,
}: {
    c: Compromisso;
    now: Date;
    destaque?: boolean;
}) {
    const st = estado(c, now);
    const passado = st === "passado";

    return (
        <article
            className={`rounded-3xl border p-6 md:p-8 ${
                destaque
                    ? "border-amber-300 bg-gradient-to-br from-amber-50 to-white shadow-sm"
                    : passado
                      ? "border-gray-200 bg-gray-50"
                      : "border-gray-200 bg-white"
            }`}
        >
            <div className="mb-3 flex flex-wrap items-center gap-2">
                {st === "hoje" && (
                    <span className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#16264a]">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-[#16264a]" aria-hidden />
                        Hoje · {horaCurta(c)}
                    </span>
                )}
                {st === "futuro" && (
                    <span className="rounded-full bg-[#16264a] px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                        {quando(c, now)}
                    </span>
                )}
                {passado && (
                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-green-800">
                        ✓ Serviço concluído
                    </span>
                )}
            </div>

            <h3
                className={`font-[family-name:var(--font-titulo)] font-bold leading-tight text-[#16264a] ${
                    destaque ? "text-3xl md:text-4xl" : "text-2xl"
                }`}
            >
                {c.titulo}
            </h3>

            <dl className="mt-4 grid gap-2 text-gray-700 sm:grid-cols-3">
                <div>
                    <dt className="text-xs font-semibold uppercase tracking-widest text-gray-500">Data</dt>
                    <dd className="capitalize">{dataExtensa(c)}</dd>
                </div>
                <div>
                    <dt className="text-xs font-semibold uppercase tracking-widest text-gray-500">Horário</dt>
                    <dd>{horaCurta(c)}</dd>
                </div>
                <div>
                    <dt className="text-xs font-semibold uppercase tracking-widest text-gray-500">Local</dt>
                    <dd>{c.local}</dd>
                </div>
            </dl>

            {c.detalhe && <p className="mt-4 leading-relaxed text-gray-700">{c.detalhe}</p>}

            <div className="mt-5 flex flex-wrap items-center gap-3">
                {st === "hoje" && c.material && (
                    <a
                        href={c.material.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-5 py-2.5 font-semibold text-[#16264a] transition hover:bg-amber-300"
                    >
                        📄 {c.material.rotulo}
                    </a>
                )}
                {st === "futuro" && c.material && (
                    <span className="text-sm italic text-gray-500">
                        Letras em PDF liberadas no dia da celebração.
                    </span>
                )}
                {!passado && (
                    <a
                        href={linkGoogleAgenda(c)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-gray-300 px-4 py-2 text-sm font-semibold text-[#16264a] hover:border-amber-400 hover:bg-amber-50"
                    >
                        📅 Adicionar à agenda
                    </a>
                )}
                {st === "hoje" && (
                    <Link
                        href="/advento"
                        className="rounded-full border border-gray-300 px-4 py-2 text-sm font-semibold text-[#16264a] hover:border-amber-400 hover:bg-amber-50"
                    >
                        Cantos do Advento
                    </Link>
                )}
            </div>
        </article>
    );
}
