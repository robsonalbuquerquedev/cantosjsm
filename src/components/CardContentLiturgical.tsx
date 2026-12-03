import Link from "next/link";
import {
    DoorOpen,
    HandHeart,
    Wine,
    Flag,
    HandHelping,
    Sun,
    BookOpenCheck,
    Megaphone,
    Sparkles,
    CheckCircle2,
    BadgeCheck,
    type LucideIcon,
} from "lucide-react";

interface CardContentLiturgicalProps {
    basePath: string; // ex: "advento", "natal", "tempo-comum"
}

interface Part {
    key: string;
    label: string;
    icon: LucideIcon;
    /** A função do canto na Missa. */
    text: string;
}

const title = "font-[family-name:var(--font-titulo)]";

const variableParts: Part[] = [
    { key: "entrada", label: "Entrada", icon: DoorOpen, text: "Abre a celebração e reúne a assembleia." },
    { key: "ofertorio", label: "Ofertório", icon: HandHeart, text: "Acompanha a apresentação do pão e do vinho." },
    { key: "comunhao", label: "Comunhão", icon: Wine, text: "Une a assembleia enquanto comunga." },
    { key: "pos-comunhao", label: "Pós-Comunhão", icon: Wine, text: "Canto de ação de graças depois da comunhão." },
    { key: "final", label: "Final", icon: Flag, text: "Encerra a celebração e envia a assembleia." },
];

const fixedParts: Part[] = [
    { key: "ato-penitencial", label: "Ato Penitencial", icon: HandHelping, text: "Pede perdão antes de ouvir a Palavra." },
    { key: "gloria", label: "Glória", icon: Sun, text: "Hino de louvor a Deus." },
    { key: "salmo", label: "Salmo", icon: BookOpenCheck, text: "Responde à primeira leitura, com refrão cantado por todos." },
    { key: "aclamacao", label: "Aclamação", icon: Megaphone, text: "Acolhe o Evangelho de pé." },
    { key: "santo", label: "Santo", icon: Sparkles, text: "Aclamação da assembleia na Oração Eucarística." },
    { key: "amem", label: "Amém", icon: CheckCircle2, text: "Resposta de todos ao final da Oração Eucarística." },
    { key: "cordeiro", label: "Cordeiro", icon: BadgeCheck, text: "Acompanha a fração do pão." },
];

/** Tempos em que o Glória não é cantado nos domingos (IGMR 53). */
const NO_GLORIA: Record<string, string> = { advento: "do Advento", quaresma: "da Quaresma" };

/** Observação que depende do tempo litúrgico, quando há. */
function seasonNote(partKey: string, basePath: string): string | undefined {
    if (partKey === "gloria") {
        return NO_GLORIA[basePath]
            ? `Não é cantado nos domingos ${NO_GLORIA[basePath]}, mas é cantado nas solenidades e festas.`
            : "Cantado aos domingos, nas solenidades e nas festas.";
    }
    if (partKey === "aclamacao" && basePath === "quaresma") {
        return "Na Quaresma, no lugar do Aleluia, canta-se um refrão próprio.";
    }
    return undefined;
}

function PartCard({ part, basePath }: { part: Part; basePath: string }) {
    const Icon = part.icon;
    const note = seasonNote(part.key, basePath);

    return (
        <li>
            <Link
                href={`/${basePath}/${part.key}`}
                className="group flex h-full items-start gap-4 rounded-2xl border border-gray-200 bg-white p-5 transition-colors hover:border-amber-500 hover:bg-amber-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
            >
                <span aria-hidden="true" className="mt-0.5 shrink-0 rounded-full bg-amber-100 p-3 text-amber-800">
                    <Icon size={22} />
                </span>
                <span className="block">
                    <span className={`${title} block text-2xl font-bold leading-tight text-gray-900 group-hover:underline`}>
                        {part.label}
                    </span>
                    <span className="mt-1 block text-gray-700">{part.text}</span>
                    {note && <span className="mt-2 block text-sm font-semibold text-amber-900">{note}</span>}
                </span>
            </Link>
        </li>
    );
}

export default function CardContentLiturgical({ basePath }: CardContentLiturgicalProps) {
    return (
        <div className="space-y-10">
            <section aria-labelledby="partes-variaveis">
                <h2 id="partes-variaveis" className={`${title} text-3xl font-bold text-gray-900`}>
                    Cantos que mudam a cada celebração
                </h2>
                <p className="mt-2 max-w-2xl text-gray-700">Escolhidos conforme o tema do dia.</p>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {variableParts.map((part) => (
                        <PartCard key={part.key} part={part} basePath={basePath} />
                    ))}
                </ul>
            </section>

            <section aria-labelledby="partes-fixas">
                <h2 id="partes-fixas" className={`${title} text-3xl font-bold text-gray-900`}>
                    Partes fixas da Missa
                </h2>
                <p className="mt-2 max-w-2xl text-gray-700">
                    Mantêm o mesmo texto e podem ser usadas por vários domingos seguidos.
                </p>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {fixedParts.map((part) => (
                        <PartCard key={part.key} part={part} basePath={basePath} />
                    ))}
                </ul>
            </section>

            <p className="text-gray-700">
                Em dúvida sobre a função de cada canto?{" "}
                <Link
                    href="/guia-liturgico"
                    className="font-semibold text-amber-800 underline decoration-amber-400 decoration-2 underline-offset-4 hover:text-amber-700"
                >
                    Veja o Guia Litúrgico
                </Link>
                .
            </p>
        </div>
    );
}
