import Link from "next/link";
import type { ReactNode } from "react";

export type LegalSection = {
    id: string;
    title: string;
    content: ReactNode;
};

type Props = {
    eyebrow: string;
    title: string;
    updated: string;
    summary: string[];
    sections: LegalSection[];
    other: { href: string; label: string };
};

export function P({ children }: { children: ReactNode }) {
    return <p className="leading-relaxed text-gray-700">{children}</p>;
}

export function UL({ children }: { children: ReactNode }) {
    return (
        <ul className="space-y-2 text-gray-700 leading-relaxed">
            {children}
        </ul>
    );
}

export function LI({ children }: { children: ReactNode }) {
    return (
        <li className="flex gap-3">
            <span
                aria-hidden
                className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400"
            />
            <span>{children}</span>
        </li>
    );
}

export function H3({ children }: { children: ReactNode }) {
    return (
        <h3 className="pt-2 text-lg font-semibold text-[#16264a]">{children}</h3>
    );
}

export function Mail() {
    return (
        <a
            href="mailto:jsmribeiraope@gmail.com"
            className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-5 py-2.5 font-semibold text-[#16264a] transition hover:bg-amber-300"
        >
            <span aria-hidden>📧</span> jsmribeiraope@gmail.com
        </a>
    );
}

export default function LegalPage({
    eyebrow,
    title,
    updated,
    summary,
    sections,
    other,
}: Props) {
    return (
        <>
            <header className="bg-[#16264a] text-white">
                <div className="mx-auto max-w-5xl px-6 py-14 md:py-20">
                    <nav aria-label="Você está em" className="mb-6 text-sm text-white/60">
                        <Link href="/" className="hover:text-amber-300">
                            Início
                        </Link>
                        <span aria-hidden> / </span>
                        <span className="text-white/80">{eyebrow}</span>
                    </nav>
                    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
                        {eyebrow}
                    </p>
                    <h1 className="font-[family-name:var(--font-titulo)] text-4xl font-bold leading-tight md:text-5xl">
                        {title}
                    </h1>
                    <p className="mt-4 text-sm text-white/70">
                        Última atualização:{" "}
                        <time className="font-semibold text-white">{updated}</time>
                    </p>
                </div>
            </header>

            <div className="mx-auto grid max-w-5xl gap-8 px-6 py-10 lg:grid-cols-[240px_1fr] lg:py-14">
                <aside className="lg:sticky lg:top-24 lg:self-start">
                    <nav
                        aria-label="Índice da página"
                        className="rounded-3xl border border-gray-200 bg-white p-5"
                    >
                        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-gray-500">
                            Nesta página
                        </p>
                        <ol className="space-y-1.5 text-sm">
                            {sections.map((s, i) => (
                                <li key={s.id}>
                                    <a
                                        href={`#${s.id}`}
                                        className="block rounded-lg px-2 py-1 text-gray-700 hover:bg-amber-50 hover:text-amber-800"
                                    >
                                        {i + 1}. {s.title}
                                    </a>
                                </li>
                            ))}
                        </ol>
                    </nav>
                </aside>

                <article className="min-w-0 space-y-5">
                    <section
                        aria-label="Em poucas palavras"
                        className="rounded-3xl border border-amber-200 bg-amber-50 p-6"
                    >
                        <h2 className="mb-3 font-[family-name:var(--font-titulo)] text-xl font-bold text-amber-900">
                            Em poucas palavras
                        </h2>
                        <ul className="space-y-1.5 text-amber-950/90">
                            {summary.map((t) => (
                                <li key={t} className="flex gap-3">
                                    <span aria-hidden className="text-amber-600">✓</span>
                                    <span>{t}</span>
                                </li>
                            ))}
                        </ul>
                    </section>

                    {sections.map((s, i) => (
                        <section
                            key={s.id}
                            id={s.id}
                            className="scroll-mt-24 space-y-3 rounded-3xl border border-gray-200 bg-white p-6 md:p-8"
                        >
                            <h2 className="font-[family-name:var(--font-titulo)] text-2xl font-bold text-[#16264a]">
                                <span className="text-amber-700">{i + 1}.</span> {s.title}
                            </h2>
                            {s.content}
                        </section>
                    ))}

                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-gray-200 bg-white p-6">
                        <p className="text-gray-700">Veja também:</p>
                        <div className="flex flex-wrap gap-2">
                            <Link
                                href={other.href}
                                className="rounded-full border border-gray-300 px-4 py-2 text-sm font-semibold text-[#16264a] hover:border-amber-400 hover:bg-amber-50"
                            >
                                {other.label}
                            </Link>
                            <Link
                                href="/contato"
                                className="rounded-full border border-gray-300 px-4 py-2 text-sm font-semibold text-[#16264a] hover:border-amber-400 hover:bg-amber-50"
                            >
                                Contato
                            </Link>
                            <Link
                                href="/sobre"
                                className="rounded-full border border-gray-300 px-4 py-2 text-sm font-semibold text-[#16264a] hover:border-amber-400 hover:bg-amber-50"
                            >
                                Sobre o projeto
                            </Link>
                        </div>
                    </div>
                </article>
            </div>
        </>
    );
}
