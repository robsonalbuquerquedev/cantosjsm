import type { Metadata } from "next";
import Link from "next/link";
import Cards from "@/components/formacao/Cards";
import { RelatedLinks } from "@/components/institucional/Blocks";
import { CELEBRATIONS } from "@/lib/celebracoes";
import { diffDays, formatDate, isoDate, nextCelebration, COLORS, todayInBrazil } from "@/lib/liturgia";

// Atualiza a cada hora para as datas das celebrações.
export const revalidate = 3600;

const siteUrl = "https://cantosjsm.com.br";
const url = `${siteUrl}/formacao-liturgica`;
const name = "Formação Litúrgica: celebrações, cantos, sinais e gestos";
const description =
    "Conteúdos para compreender melhor a liturgia: celebrações do ano, cantos, sinais e gestos da Missa, com explicações simples para ministérios de música.";

export const metadata: Metadata = {
    title: name, // o layout acrescenta " | CantosJSM"
    description,
    alternates: { canonical: url },
    openGraph: { title: name, description, url, siteName: "CantosJSM", type: "website", locale: "pt_BR" },
    twitter: { card: "summary_large_image", title: name, description },
};

const title = "font-[family-name:var(--font-titulo)]";
const heading = `${title} text-3xl font-bold text-gray-900 md:text-4xl`;

export default function FormacaoLiturgicaPage() {
    const today = todayInBrazil();
    const celebrations = CELEBRATIONS.map((page) => ({ page, next: nextCelebration(page.name, today) }))
        .filter((c) => c.next)
        .sort((a, b) => a.next!.date.getTime() - b.next!.date.getTime());

    return (
        <div className="space-y-12 md:space-y-20">
            <header className="rounded-3xl bg-[#16264a] px-5 py-10 text-white md:px-12 md:py-14">
                <h1 className={`${title} text-5xl font-bold leading-[1.05] md:text-7xl`}>Formação Litúrgica</h1>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">
                    Conteúdos formativos para compreender melhor a liturgia, seus cantos, celebrações, sinais e gestos.
                </p>
            </header>

            <section aria-labelledby="titulo-celebracoes">
                <h2 id="titulo-celebracoes" className={heading}>Celebrações do ano</h2>
                <p className="mt-3 max-w-2xl text-lg text-gray-700">O que a Igreja celebra em cada data e como isso aparece nos cantos.</p>
                <ul className="mt-6 grid gap-3 md:grid-cols-2">
                    {celebrations.map(({ page, next }) => (
                        <li key={page.slug}>
                            <Link
                                href={`/celebracoes/${page.slug}`}
                                className="group flex h-full items-center gap-4 rounded-2xl border border-gray-200 bg-white p-4 transition-colors hover:border-amber-500 hover:bg-amber-50"
                            >
                                <span aria-hidden="true" className="h-3 w-3 shrink-0 rounded-full" style={{ backgroundColor: COLORS[next!.color].strong }} />
                                <span className="flex-1 font-semibold text-gray-900 group-hover:underline">{page.name}</span>
                                <time dateTime={isoDate(next!.date)} className="shrink-0 text-sm text-gray-600">
                                    {diffDays(next!.date, today) === 0 ? "hoje" : formatDate(next!.date, { day: "numeric", month: "short" })}
                                </time>
                            </Link>
                        </li>
                    ))}
                </ul>
            </section>

            <section aria-labelledby="titulo-temas">
                <h2 id="titulo-temas" className={heading}>Temas para estudar</h2>
                <Cards />
            </section>

            <RelatedLinks
                heading="Para levar à prática"
                links={[
                    { href: "/guia-liturgico", label: "Guia litúrgico", text: "A função de cada canto da Missa." },
                    { href: "/#roteiro", label: "Cantos para a Missa", text: "Escolha pelo tempo e pelo momento da celebração." },
                ]}
            />
        </div>
    );
}
