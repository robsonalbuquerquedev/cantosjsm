import Link from "next/link";
import { BookOpen, Calendar, Hand, Music, Sparkles, Star } from "lucide-react";
import { formacaoData } from "@/data/formacaoData";

const title = "font-[family-name:var(--font-titulo)]";

const icons: Record<string, React.ElementType> = {
    "Canto Litúrgico × Canto Religioso": Music,
    Solenidades: Calendar,
    "Dia de Reis (Epifania do Senhor)": Star,
    "Histórias dos Santos": BookOpen,
    "Símbolos da Liturgia": Sparkles,
    "Gestos da Missa": Hand,
};

/** Todos os temas ficam no HTML, em uma só página, para leitores e buscadores. */
export default function Cards() {
    return (
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {formacaoData.map((item) => {
                const Icon = icons[item.title];
                const active = item.status === "active" && item.href;
                const body = (
                    <>
                        <span className="flex items-start justify-between gap-3">
                            {Icon ? <Icon size={28} strokeWidth={1.5} aria-hidden="true" className="text-amber-700" /> : <span />}
                            {!active && <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-900">Em breve</span>}
                        </span>
                        <span className={`${title} mt-4 block text-2xl font-bold text-gray-900 ${active ? "underline-offset-4 group-hover:underline" : ""}`}>
                            {item.title}
                        </span>
                        <span className="mt-2 block leading-relaxed text-gray-700">{item.description}</span>
                    </>
                );
                return (
                    <li key={item.title}>
                        {active ? (
                            <Link href={item.href!} className="group block h-full rounded-3xl border border-gray-200 bg-white p-6 transition-colors hover:border-amber-500 hover:bg-amber-50">
                                {body}
                            </Link>
                        ) : (
                            <div className="h-full rounded-3xl border border-dashed border-gray-300 bg-white/60 p-6">{body}</div>
                        )}
                    </li>
                );
            })}
        </ul>
    );
}
