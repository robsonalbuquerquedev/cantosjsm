import Link from "next/link";
import VerseBox from "@/components/ui/VerseBox";
import { formatDate, mysteriesOfDay } from "@/lib/liturgia";

const title = "font-[family-name:var(--font-titulo)]";

const card = "rounded-3xl p-6 md:p-8";
const rowLink =
    "group flex items-center justify-between gap-4 py-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600";

const articles = [
    { href: "/formacao-liturgica/canto-liturgico-vs-canto-religioso", label: "Canto litúrgico ou canto religioso?" },
    { href: "/formacao-liturgica/simbolos-da-liturgia", label: "Os símbolos da liturgia: objetos, cores e sinais" },
    { href: "/formacao-liturgica/gestos-da-missa", label: "Gestos e posturas na Missa" },
    { href: "/formacao-liturgica/dia-de-reis", label: "Dia de Reis: a Epifania do Senhor" },
];

const devotions = [
    { href: "/marianas", label: "Cantos marianos" },
    { href: "/espirito-santo", label: "Espírito Santo" },
    { href: "/adoracao", label: "Adoração" },
    { href: "/hinos", label: "Hinos" },
    { href: "/padroeiro-da-cidade", label: "Padroeiro da cidade" },
];

export default function PrayAndLearn({ today }: { today: Date }) {
    const mysteries = mysteriesOfDay(today);
    const weekday = formatDate(today, { weekday: "long" });

    return (
        <section aria-labelledby="titulo-rezar">
            <h2 id="titulo-rezar" className={`${title} text-4xl font-bold text-gray-900 md:text-5xl`}>
                Para rezar e se formar
            </h2>

            <div className="mt-8 grid gap-4 md:grid-cols-6">
                {/* Terço do dia */}
                <article className={`${card} bg-[#16264a] text-white md:col-span-3 md:row-span-2`}>
                    <h3 className={`${title} text-3xl font-bold`}>{mysteries.name}</h3>
                    <p className="mt-1 text-white/75">O terço de hoje, {weekday}</p>

                    {/* as contas do terço */}
                    <ol className="relative mt-6 space-y-4 before:absolute before:bottom-3 before:left-[7px] before:top-3 before:w-px before:bg-amber-300/50">
                        {mysteries.list.map((mystery) => (
                            <li key={mystery} className="relative flex items-center gap-4">
                                <span aria-hidden="true" className="h-4 w-4 shrink-0 rounded-full bg-amber-300" />
                                <span className="text-lg">{mystery}</span>
                            </li>
                        ))}
                    </ol>

                    <Link
                        href="/guia-do-rosario#passo-passo"
                        className="mt-8 inline-block rounded-xl bg-amber-400 px-5 py-3 font-semibold text-gray-900 transition hover:bg-amber-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                        Rezar o terço passo a passo
                    </Link>
                </article>

                {/* Formação */}
                <article className={`${card} border border-gray-200 bg-white md:col-span-3`}>
                    <h3 className={`${title} text-2xl font-bold text-gray-900`}>
                        <Link href="/formacao-liturgica" className="hover:underline">
                            Formação litúrgica
                        </Link>
                    </h3>
                    <ul className="mt-2 divide-y divide-gray-100">
                        {articles.map((a) => (
                            <li key={a.href}>
                                <Link href={a.href} className={`${rowLink} text-gray-800`}>
                                    <span className="group-hover:underline">{a.label}</span>
                                    <span aria-hidden="true" className="text-amber-600 transition group-hover:translate-x-1">›</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </article>

                {/* Guia litúrgico */}
                <Link
                    href="/guia-liturgico"
                    className={`${card} group block bg-amber-400 text-gray-900 transition hover:bg-amber-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 md:col-span-3`}
                >
                    <h3 className={`${title} text-2xl font-bold`}>Guia litúrgico dos cantos</h3>
                    <p className="mt-2">
                        O que é o canto de entrada, qual a função do salmo e como escolher os cantos de cada tempo.
                    </p>
                    <span className="mt-4 inline-block font-semibold underline underline-offset-4">Ler o guia</span>
                </Link>

                {/* Devocionais */}
                <article className={`${card} border border-gray-200 bg-white md:col-span-4`}>
                    <h3 className={`${title} text-2xl font-bold text-gray-900`}>Cantos devocionais</h3>
                    <p className="mt-1 text-gray-600">Para novenas, adorações, encontros e momentos de oração.</p>
                    <ul className="mt-5 flex flex-wrap gap-3">
                        {devotions.map((d) => (
                            <li key={d.href}>
                                <Link
                                    href={d.href}
                                    className="block rounded-full border border-gray-300 px-5 py-2.5 font-semibold text-gray-800 transition hover:border-amber-500 hover:bg-amber-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600"
                                >
                                    {d.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </article>

                {/* Versículo */}
                <div className="md:col-span-2">
                    <VerseBox />
                </div>
            </div>
        </section>
    );
}
