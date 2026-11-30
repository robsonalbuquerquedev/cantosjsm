import Link from "next/link";

const title = "font-[family-name:var(--font-titulo)]";

const questions = [
    {
        q: "Pode cantar o Glória no Advento?",
        a: "Nos domingos do Advento o Glória é omitido. Ele volta nas solenidades e festas celebradas nesse período, como a Imaculada Conceição, e ressoa com destaque no Natal.",
        href: "/advento",
        link: "Ver as partes da Missa no Advento",
    },
    {
        q: "Qual a diferença entre canto litúrgico e canto religioso?",
        a: "O canto litúrgico faz parte do rito e se liga ao tempo e ao momento da celebração. O canto religioso nasce da devoção e tem lugar em retiros, novenas e encontros.",
        href: "/formacao-liturgica/canto-liturgico-vs-canto-religioso",
        link: "Ler a comparação completa",
    },
    {
        q: "Como escolher os cantos de cada Missa?",
        a: "Comece pelo tempo litúrgico, leia os textos do dia e escolha cantos cuja letra sirva ao momento do rito e possa ser cantada pela assembleia.",
        href: "/guia-liturgico",
        link: "Abrir o guia litúrgico",
    },
    {
        q: "Quais mistérios do terço se rezam em cada dia?",
        a: "Gozosos na segunda e no sábado, dolorosos na terça e na sexta, gloriosos na quarta e no domingo, luminosos na quinta.",
        href: "/guia-do-rosario#dias-da-semana",
        link: "Ver o guia do Rosário",
    },
];

export default function HomeFaq() {
    return (
        <section aria-labelledby="titulo-duvidas" className="grid gap-8 md:grid-cols-[15rem_1fr]">
            <h2 id="titulo-duvidas" className={`${title} text-4xl font-bold leading-tight text-gray-900`}>
                Dúvidas de quem canta
            </h2>
            <div className="divide-y divide-gray-200 border-y border-gray-200">
                {questions.map((item) => (
                    <details key={item.q} className="group">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-semibold text-gray-900 [&::-webkit-details-marker]:hidden">
                            {item.q}
                            <span aria-hidden="true" className="text-2xl text-amber-600 transition group-open:rotate-45">+</span>
                        </summary>
                        <div className="max-w-2xl pb-5 text-gray-700">
                            <p className="leading-relaxed">{item.a}</p>
                            <Link href={item.href} className="mt-3 inline-block font-semibold text-amber-700 underline underline-offset-4">
                                {item.link}
                            </Link>
                        </div>
                    </details>
                ))}
            </div>
        </section>
    );
}
