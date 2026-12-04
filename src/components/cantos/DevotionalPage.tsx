import Link from "next/link";
import SongList from "@/components/SongList";
import { RelatedLinks } from "@/components/institucional/Blocks";
import { DEVOTIONAL, type DevotionalKey } from "@/lib/devocionais";

const display = "font-[family-name:var(--font-titulo)]";
const heading = `${display} text-3xl font-bold text-gray-900 md:text-4xl`;
const textLink = "font-semibold text-amber-800 underline decoration-amber-400 decoration-2 underline-offset-4 hover:text-amber-700";

/** Página de cantos fora dos tempos litúrgicos: topo, apresentação, lista de cantos e links. */
export default function DevotionalPage({ kind }: { kind: DevotionalKey }) {
    const page = DEVOTIONAL[kind];
    const others = Object.entries(DEVOTIONAL).filter(([key]) => key !== kind);

    return (
        <div className="space-y-12 md:space-y-16">
            <header className="rounded-3xl px-5 py-10 text-white md:px-12 md:py-14" style={{ backgroundColor: page.color }}>
                <h1 className={`${display} text-5xl font-bold leading-[1.05] md:text-7xl`}>{page.title}</h1>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{page.lead}</p>
            </header>

            <section aria-labelledby="sobre-estes-cantos" className="grid gap-6 md:grid-cols-[1fr_2fr] md:gap-12">
                <h2 id="sobre-estes-cantos" className={heading}>{page.heading}</h2>
                <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-gray-800">
                    {page.intro.map((p) => (
                        <p key={p}>{p}</p>
                    ))}
                </div>
            </section>

            <SongList category={page.category} title={page.title} />

            <section aria-labelledby="quando-cantar">
                <h2 id="quando-cantar" className={heading}>Quando cantar</h2>
                <ul className="mt-6 grid gap-4 md:grid-cols-3">
                    {page.when.map((item) => (
                        <li key={item.title} className="rounded-3xl border border-gray-200 bg-white p-6">
                            <h3 className={`${display} text-2xl font-bold text-gray-900`}>{item.title}</h3>
                            <p className="mt-2 leading-relaxed text-gray-800">{item.text}</p>
                            {item.href && (
                                <Link href={item.href} className={`${textLink} mt-3 block`}>
                                    {item.link}
                                </Link>
                            )}
                        </li>
                    ))}
                </ul>
            </section>

            <section aria-labelledby="outros-cantos">
                <h2 id="outros-cantos" className={`${display} text-2xl font-bold text-gray-900`}>Outros cantos</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                    {others.map(([key, other]) => (
                        <li key={key}>
                            <Link
                                href={other.href}
                                className="inline-flex rounded-full border border-gray-300 bg-white px-4 py-2 font-semibold text-gray-800 hover:border-amber-500 hover:bg-amber-50"
                            >
                                {other.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </section>

            <RelatedLinks heading="Continue navegando" links={page.links} />
        </div>
    );
}
