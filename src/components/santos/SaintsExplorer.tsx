"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";

export interface ExplorerSaint {
    slug: string;
    name: string;
    period: string;
    martyr: boolean;
    famous: boolean;
    impact: boolean;
    summary: string;
    feastLabel: string;
    /** Posição da próxima celebração no calendário (0 = hoje). */
    daysUntil: number;
    /** Destino do link, quando existe página. */
    href?: string;
    hasStory: boolean;
}

const FILTERS = [
    { key: "todos", label: "Todos", test: () => true },
    { key: "historia", label: "Com história completa", test: (s: ExplorerSaint) => s.hasStory },
    { key: "conhecidos", label: "Mais conhecidos", test: (s: ExplorerSaint) => s.famous },
    { key: "impacto", label: "Grande impacto", test: (s: ExplorerSaint) => s.impact },
    { key: "martires", label: "Mártires", test: (s: ExplorerSaint) => s.martyr },
    { key: "nao-martires", label: "Não mártires", test: (s: ExplorerSaint) => !s.martyr },
] as const;

type FilterKey = (typeof FILTERS)[number]["key"];

const title = "font-[family-name:var(--font-titulo)]";
const normalize = (v: string) => v.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

export default function SaintsExplorer({ saints }: { saints: ExplorerSaint[] }) {
    const [filter, setFilter] = useState<FilterKey>("todos");
    const [query, setQuery] = useState("");
    const [order, setOrder] = useState<"nome" | "data">("nome");
    const searchId = useId();
    const orderId = useId();

    const visible = useMemo(() => {
        const test = FILTERS.find((f) => f.key === filter)!.test;
        const q = normalize(query.trim());
        return saints
            .filter((s) => test(s) && (!q || normalize(`${s.name} ${s.summary}`).includes(q)))
            .sort((a, b) => (order === "data" ? a.daysUntil - b.daysUntil : a.name.localeCompare(b.name, "pt-BR")));
    }, [saints, filter, query, order]);

    const clear = () => {
        setFilter("todos");
        setQuery("");
    };

    return (
        <div>
            <div role="group" aria-label="Filtrar santos" className="flex flex-wrap gap-2">
                {FILTERS.map((f) => (
                    <button
                        key={f.key}
                        type="button"
                        aria-pressed={filter === f.key}
                        onClick={() => setFilter(f.key)}
                        className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
                            filter === f.key
                                ? "border-amber-400 bg-amber-400 text-gray-900"
                                : "border-gray-300 bg-white text-gray-800 hover:border-amber-500 hover:bg-amber-50"
                        }`}
                    >
                        {f.label}
                    </button>
                ))}
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto]">
                <div>
                    <label htmlFor={searchId} className="mb-1 block text-sm font-semibold text-gray-800">
                        Buscar por nome
                    </label>
                    <input
                        id={searchId}
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Ex.: Teresa, Francisco, Luzia"
                        className="w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-base text-gray-900 placeholder:text-gray-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
                    />
                </div>
                <div>
                    <label htmlFor={orderId} className="mb-1 block text-sm font-semibold text-gray-800">
                        Ordenar
                    </label>
                    <select
                        id={orderId}
                        value={order}
                        onChange={(e) => setOrder(e.target.value as "nome" | "data")}
                        className="w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-base text-gray-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 sm:w-auto"
                    >
                        <option value="nome">Por nome</option>
                        <option value="data">Por próxima celebração</option>
                    </select>
                </div>
            </div>

            <p role="status" className="mt-4 text-sm text-gray-700">
                {visible.length === 1 ? "1 santo encontrado." : `${visible.length} santos encontrados.`}
            </p>

            {visible.length === 0 ? (
                <div className="mt-4 rounded-3xl border border-gray-200 bg-white p-8 text-center">
                    <p className="text-lg text-gray-800">Nenhum santo corresponde a esta busca.</p>
                    <button
                        type="button"
                        onClick={clear}
                        className="mt-4 rounded-full bg-amber-400 px-5 py-2 font-semibold text-gray-900 hover:bg-amber-300"
                    >
                        Limpar filtros
                    </button>
                </div>
            ) : (
                <ul className="mt-4 grid gap-3 md:grid-cols-2">
                    {visible.map((s) => (
                        <li key={s.slug}>
                            <SaintCard saint={s} />
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

function SaintCard({ saint: s }: { saint: ExplorerSaint }) {
    const body = (
        <>
            <span className="flex items-start justify-between gap-3">
                <span className={`${title} text-2xl font-bold leading-tight text-gray-900 group-hover:underline`}>{s.name}</span>
                {s.martyr && (
                    <span className="mt-1 shrink-0 rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-900">Mártir</span>
                )}
            </span>
            <span className="mt-1 block text-sm text-gray-600">
                {s.period} · celebração em {s.feastLabel}
            </span>
            <span className="mt-3 block leading-relaxed text-gray-800">{s.summary}</span>
            <span className="mt-3 block text-sm font-semibold text-amber-800">
                {s.hasStory ? "Ler a história completa" : s.href ? "Ver a celebração" : "História completa em breve"}
            </span>
        </>
    );

    const base = "block h-full rounded-3xl border p-6";
    if (s.href) {
        return (
            <Link
                href={s.href}
                className={`group ${base} transition-colors ${
                    s.hasStory ? "border-amber-400 bg-amber-50 hover:bg-amber-100" : "border-gray-200 bg-white hover:border-amber-500 hover:bg-amber-50"
                }`}
            >
                {body}
            </Link>
        );
    }
    return <div className={`${base} border-gray-200 bg-white`}>{body}</div>;
}
