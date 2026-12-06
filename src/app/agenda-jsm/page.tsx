import type { Metadata } from "next";
import Link from "next/link";
import EventCard from "@/components/agenda/EventCard";
import { AGENDA, estado, inicio } from "@/lib/agenda";

// A página se renova a cada 10 minutos para virar "hoje" e "concluído" sozinha.
export const revalidate = 600;

export const metadata: Metadata = {
    title: {
        absolute: "Agenda do Ministério de Música JSM | Juventude de Santa Maria",
    },
    description:
        "Confira a Agenda do Ministério de Música da Juventude de Santa Maria (JSM). Veja as datas em que o grupo exerce seu serviço musical nas celebrações litúrgicas e em outras missões pastorais.",
    alternates: { canonical: "https://cantosjsm.com.br/agenda-jsm" },
    openGraph: {
        title: "Agenda do Ministério de Música JSM",
        description:
            "Datas e compromissos do Ministério de Música da Juventude de Santa Maria nas celebrações litúrgicas e missões pastorais.",
        url: "https://cantosjsm.com.br/agenda-jsm",
        siteName: "Cantos JSM",
        type: "website",
        locale: "pt_BR",
        images: [
            {
                url: "https://cantosjsm.com.br/og/og-agenda-jsm.png",
                width: 1200,
                height: 630,
                alt: "Agenda do Ministério de Música da Juventude de Santa Maria",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Agenda do Ministério de Música JSM",
        description:
            "Acompanhe as datas do serviço musical da Juventude de Santa Maria nas celebrações litúrgicas.",
        images: ["https://cantosjsm.com.br/og/og-agenda-jsm.png"],
    },
};

export default function AgendaJSMPage() {
    const now = new Date();
    const ordenados = [...AGENDA].sort((a, b) => inicio(a).getTime() - inicio(b).getTime());
    const proximos = ordenados.filter((c) => estado(c, now) !== "passado");
    const passados = ordenados.filter((c) => estado(c, now) === "passado").reverse();
    const [destaque, ...demais] = proximos;

    return (
        <>
            <header className="bg-[#16264a] text-white">
                <div className="mx-auto max-w-5xl px-6 py-14 md:py-20">
                    <nav aria-label="Você está em" className="mb-6 text-sm text-white/60">
                        <Link href="/" className="hover:text-amber-300">Início</Link>
                        <span aria-hidden> / </span>
                        <span className="text-white/80">Agenda JSM</span>
                    </nav>
                    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
                        Ministério de Música
                    </p>
                    <h1 className="font-[family-name:var(--font-titulo)] text-4xl font-bold leading-tight md:text-5xl">
                        Agenda do Ministério de Música JSM
                    </h1>
                    <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/80">
                        As datas em que a Juventude de Santa Maria presta seu serviço musical,
                        principalmente cantando nas celebrações litúrgicas e, quando necessário,
                        em outras missões pastorais.
                    </p>
                </div>
            </header>

            <div className="mx-auto max-w-5xl space-y-10 px-6 py-10 md:py-14">
                <section aria-labelledby="proximo">
                    <h2 id="proximo" className="mb-4 font-[family-name:var(--font-titulo)] text-2xl font-bold text-[#16264a]">
                        {destaque && estado(destaque, now) === "hoje" ? "É hoje" : "Próximo compromisso"}
                    </h2>
                    {destaque ? (
                        <EventCard c={destaque} now={now} destaque />
                    ) : (
                        <div className="rounded-3xl border border-gray-200 bg-white p-8 text-gray-700">
                            Nenhum compromisso marcado no momento. Volte em breve ou{" "}
                            <Link href="/contato" className="font-semibold text-amber-800 underline underline-offset-2">
                                fale com a JSM
                            </Link>
                            .
                        </div>
                    )}
                </section>

                {demais.length > 0 && (
                    <section aria-labelledby="depois">
                        <h2 id="depois" className="mb-4 font-[family-name:var(--font-titulo)] text-2xl font-bold text-[#16264a]">
                            Em seguida
                        </h2>
                        <div className="space-y-4">
                            {demais.map((c) => <EventCard key={c.id} c={c} now={now} />)}
                        </div>
                    </section>
                )}

                {passados.length > 0 && (
                    <section aria-labelledby="passados">
                        <h2 id="passados" className="mb-4 font-[family-name:var(--font-titulo)] text-2xl font-bold text-[#16264a]">
                            Já realizados
                        </h2>
                        <div className="space-y-4">
                            {passados.map((c) => <EventCard key={c.id} c={c} now={now} />)}
                        </div>
                    </section>
                )}

                <section className="rounded-3xl border border-gray-200 bg-white p-6 md:p-8">
                    <h2 className="font-[family-name:var(--font-titulo)] text-xl font-bold text-[#16264a]">
                        Quer a JSM na sua celebração?
                    </h2>
                    <p className="mt-2 leading-relaxed text-gray-700">
                        Escreva para nós pela página de contato e combinamos os detalhes. Enquanto isso,
                        conheça os cantos do tempo litúrgico em que estamos.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                        <Link href="/contato" className="rounded-full bg-amber-400 px-5 py-2.5 font-semibold text-[#16264a] hover:bg-amber-300">
                            Entrar em contato
                        </Link>
                        <Link href="/advento" className="rounded-full border border-gray-300 px-5 py-2.5 font-semibold text-[#16264a] hover:border-amber-400 hover:bg-amber-50">
                            Cantos do Advento
                        </Link>
                        <Link href="/sobre" className="rounded-full border border-gray-300 px-5 py-2.5 font-semibold text-[#16264a] hover:border-amber-400 hover:bg-amber-50">
                            Sobre a JSM
                        </Link>
                    </div>
                </section>
            </div>
        </>
    );
}
