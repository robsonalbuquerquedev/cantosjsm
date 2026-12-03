import Link from "next/link";
import {
    BadgeCheck,
    CheckCircle2,
    DoorOpen,
    Flag,
    HandHeart,
    HandHelping,
    Megaphone,
    Sparkles,
    Sun,
    Wine,
    BookOpenCheck,
    type LucideIcon,
} from "lucide-react";
import SongList from "@/components/SongList";
import { RelatedLinks } from "@/components/institucional/Blocks";
import { COLORS, SEASONS } from "@/lib/liturgia";
import { MASS_ORDER, PARTS, PART_NOTES, type PartKey } from "@/lib/partes";
import type { LiturgicalSeason } from "@/types/song";

const ICONS: Record<PartKey, LucideIcon> = {
    entrada: DoorOpen,
    "ato-penitencial": HandHelping,
    gloria: Sun,
    salmo: BookOpenCheck,
    aclamacao: Megaphone,
    ofertorio: HandHeart,
    santo: Sparkles,
    amem: CheckCircle2,
    cordeiro: BadgeCheck,
    comunhao: Wine,
    "pos-comunhao": Wine,
    final: Flag,
};

const display = "font-[family-name:var(--font-titulo)]";
const heading = `${display} text-3xl font-bold text-gray-900 md:text-4xl`;
const textLink = "font-semibold text-amber-800 underline decoration-amber-400 decoration-2 underline-offset-4 hover:text-amber-700";

interface PartPageProps {
    part: PartKey;
    liturgicalSeason: LiturgicalSeason;
    /** Substitui o h1 padrão da parte. */
    title?: string;
}

/** Página de uma parte da Missa em um tempo litúrgico, com os cantos e a navegação entre as partes. */
export default function PartPage({ part, liturgicalSeason, title }: PartPageProps) {
    const info = PARTS[part];
    const season = SEASONS[liturgicalSeason];
    const color = COLORS[season.color];
    const Icon = ICONS[part];
    const h1 = title ?? info.title;
    const note = PART_NOTES[`${part}:${liturgicalSeason}`];

    const at = MASS_ORDER.indexOf(part);
    const before = at > 0 ? MASS_ORDER[at - 1] : undefined;
    const after = at < MASS_ORDER.length - 1 ? MASS_ORDER[at + 1] : undefined;
    const others = Object.values(SEASONS).filter((s) => s.key !== liturgicalSeason);

    return (
        <div className="space-y-12 md:space-y-16">
            <header className="rounded-3xl px-5 py-10 text-white md:px-12 md:py-14" style={{ backgroundColor: color.deep }}>
                <p>
                    <Link href={`/${season.key}`} className="underline underline-offset-4 hover:text-white/80">
                        Cantos {season.ofSeason}
                    </Link>
                </p>
                <h1 className={`${display} mt-4 flex items-center gap-3 text-4xl font-bold leading-[1.05] md:text-6xl`}>
                    <Icon aria-hidden="true" size={40} style={{ color: color.accent }} className="shrink-0" />
                    {h1}
                </h1>
                <p className="mt-3 text-white/90">Para a Missa {season.inSeason}</p>
            </header>

            <section aria-labelledby="sobre-a-parte" className="grid gap-6 md:grid-cols-[1fr_2fr] md:gap-12">
                <h2 id="sobre-a-parte" className={heading}>{info.heading}</h2>
                <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-gray-800">
                    {info.intro.map((p) => (
                        <p key={p}>{p}</p>
                    ))}
                </div>
            </section>

            {note && (
                <aside aria-label={`Observação ${season.inSeason}`} className="mx-auto w-full max-w-3xl rounded-3xl border border-amber-400 bg-amber-50 p-6">
                    <p className="font-semibold text-amber-900">{note.text}</p>
                    {note.href && (
                        <Link href={note.href} className={`${textLink} mt-3 block`}>
                            {note.link}
                        </Link>
                    )}
                </aside>
            )}

            <SongList category={part} liturgicalSeason={liturgicalSeason} title={h1} />

            <nav aria-label="Ordem da Missa" className="grid gap-4 sm:grid-cols-2">
                {before ? (
                    <Link href={`/${season.key}/${before}`} className="group rounded-3xl border border-gray-200 bg-white p-6 transition-colors hover:border-amber-500 hover:bg-amber-50">
                        <span className="block text-sm font-semibold text-gray-600">Antes na Missa</span>
                        <span className={`${display} mt-1 block text-2xl font-bold text-gray-900 group-hover:underline`}>{PARTS[before].label}</span>
                    </Link>
                ) : (
                    <Link href={`/${season.key}`} className="group rounded-3xl border border-gray-200 bg-white p-6 transition-colors hover:border-amber-500 hover:bg-amber-50">
                        <span className="block text-sm font-semibold text-gray-600">Voltar</span>
                        <span className={`${display} mt-1 block text-2xl font-bold text-gray-900 group-hover:underline`}>Todas as partes {season.ofSeason}</span>
                    </Link>
                )}
                {after ? (
                    <Link href={`/${season.key}/${after}`} className="group rounded-3xl border border-amber-400 bg-amber-400 p-6 transition-colors hover:bg-amber-300 sm:text-right">
                        <span className="block text-sm font-semibold text-gray-900">Depois na Missa</span>
                        <span className={`${display} mt-1 block text-2xl font-bold text-gray-900 group-hover:underline`}>{PARTS[after].label}</span>
                    </Link>
                ) : (
                    <Link href={`/${season.key}`} className="group rounded-3xl border border-amber-400 bg-amber-400 p-6 transition-colors hover:bg-amber-300 sm:text-right">
                        <span className="block text-sm font-semibold text-gray-900">Fim da Missa</span>
                        <span className={`${display} mt-1 block text-2xl font-bold text-gray-900 group-hover:underline`}>Todas as partes {season.ofSeason}</span>
                    </Link>
                )}
            </nav>

            <section aria-labelledby="outros-tempos">
                <h2 id="outros-tempos" className={`${display} text-2xl font-bold text-gray-900`}>
                    {info.label} em outros tempos
                </h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                    {others.map((s) => (
                        <li key={s.key}>
                            <Link
                                href={`/${s.key}/${part}`}
                                className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-2 font-semibold text-gray-800 hover:border-amber-500 hover:bg-amber-50"
                            >
                                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: COLORS[s.color].strong }} />
                                {s.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </section>

            <RelatedLinks
                heading="Continue navegando"
                links={[
                    { href: `/${season.key}`, label: `Cantos ${season.ofSeason}`, text: "Todas as partes da Missa neste tempo." },
                    { href: "/guia-liturgico", label: "Guia litúrgico", text: "A função de cada canto da Missa." },
                ]}
            />
        </div>
    );
}
