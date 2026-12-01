import Link from "next/link";

const title = "font-[family-name:var(--font-titulo)]";

/**
 * Citação conforme a Instrução Geral do Missal Romano, n. 39:
 * a frase de Santo Agostinho é "cantar é próprio de quem ama";
 * "quem canta bem, reza duas vezes" é apresentado como provérbio antigo.
 */
export function SingingQuote() {
    return (
        <figure className="rounded-3xl border border-amber-200 bg-amber-50 px-6 py-10 text-center md:px-12 md:py-14">
            <blockquote>
                <p className={`${title} text-4xl font-bold leading-tight text-gray-900 md:text-5xl`}>
                    “Cantar é próprio de quem ama.”
                </p>
            </blockquote>
            <figcaption className="mt-4 text-gray-700">
                Santo Agostinho, Sermão 336, citado na Instrução Geral do Missal Romano, n. 39
            </figcaption>
            <p className="mx-auto mt-6 max-w-lg border-t border-amber-200 pt-6 text-lg text-gray-800">
                No mesmo parágrafo, a Igreja lembra um antigo provérbio:{" "}
                <q className="font-semibold text-amber-800">Quem canta bem, reza duas vezes.</q>
            </p>
        </figure>
    );
}

export interface RelatedLink {
    href: string;
    label: string;
    text: string;
}

/** Caminhos para continuar navegando. O primeiro link recebe o destaque. */
export function RelatedLinks({ heading, links }: { heading: string; links: RelatedLink[] }) {
    const columns = links.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2";

    return (
        <nav aria-labelledby="continue-navegando">
            <h2 id="continue-navegando" className={`${title} text-3xl font-bold text-gray-900`}>
                {heading}
            </h2>
            <ul className={`mt-6 grid gap-4 ${columns}`}>
                {links.map((link, index) => (
                    <li key={link.href}>
                        <Link
                            href={link.href}
                            className={`group block h-full rounded-3xl border p-6 transition-colors ${
                                index === 0
                                    ? "border-amber-400 bg-amber-400 hover:bg-amber-300"
                                    : "border-gray-200 bg-white hover:border-amber-500 hover:bg-amber-50"
                            }`}
                        >
                            <span
                                className={`${title} block text-2xl font-bold text-gray-900 underline-offset-4 group-hover:underline`}
                            >
                                {link.label}
                            </span>
                            <span className={`mt-1 block ${index === 0 ? "text-gray-900" : "text-gray-600"}`}>
                                {link.text}
                            </span>
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
