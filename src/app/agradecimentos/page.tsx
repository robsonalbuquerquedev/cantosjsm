import type { Metadata } from "next";
import Link from "next/link";
import { RelatedLinks, SingingQuote } from "@/components/institucional/Blocks";

const siteUrl = "https://cantosjsm.com.br";
const url = `${siteUrl}/agradecimentos`;
const name = "Agradecimentos";
const description =
    "A gratidão de Robson Albuquerque e da Juventude de Santa Maria (JSM) a quem apoia o CantosJSM com orações, cantos, sugestões e partilha.";
const image = { url: `${siteUrl}/og-agradecimentos.png`, width: 1200, height: 630, alt: "Agradecimentos - CantosJSM" };

export const metadata: Metadata = {
    title: name, // o layout acrescenta " | CantosJSM"
    description,
    alternates: { canonical: url },
    openGraph: {
        title: `${name} | CantosJSM`,
        description,
        url,
        siteName: "CantosJSM",
        type: "website",
        locale: "pt_BR",
        images: [image],
    },
    twitter: {
        card: "summary_large_image",
        title: `${name} | CantosJSM`,
        description,
        images: [image.url],
    },
};

const title = "font-[family-name:var(--font-titulo)]";
const heading = `${title} mt-10 mb-3 text-2xl font-bold text-amber-700 md:text-3xl`;

export default function AgradecimentosPage() {
    return (
        <div className="space-y-16 md:space-y-24">
            {/* A página é uma carta: uma coluna, com abertura e assinatura */}
            <article className="mx-auto max-w-3xl overflow-hidden rounded-3xl border border-gray-200 bg-white">
                <div aria-hidden="true" className="h-2 bg-amber-400" />

                <div className="px-5 py-8 text-lg leading-relaxed text-gray-800 md:px-14 md:py-14">
                    <h1 className={`${title} text-[length:min(10vw,2.25rem)] font-bold leading-tight text-gray-900 sm:text-5xl md:text-6xl`}>{name}</h1>

                    <p className="mt-6 text-xl leading-relaxed md:text-2xl md:leading-relaxed">
                        O <strong>CantosJSM</strong> nasceu da vivência real e do amor que a Juventude de Santa Maria tem
                        pelo serviço nas celebrações. Este projeto não é apenas um site — é fruto da generosidade,
                        dedicação e do desejo sincero de facilitar a missão de tantos ministérios de música que, com
                        alegria, ajudam o povo de Deus a rezar cantando.
                    </p>

                    <section>
                        <h2 className={heading}>Às Irmãs de Santa Maria</h2>
                        <p>
                            Agradecemos de coração às <strong>Irmãs de Santa Maria</strong>, que com seu testemunho,
                            espiritualidade e carinho, inspiram caminhos de fé e serviço em todo o mundo. Este projeto é
                            também um reflexo do carisma que elas nos ensinam a viver: simplicidade, entrega e amor ao
                            próximo.
                        </p>
                    </section>

                    <section>
                        <h2 className={heading}>Aos jovens da JSM</h2>
                        <p>
                            Nosso agradecimento especial aos jovens da <strong>JSM – Juventude de Santa Maria</strong>, que
                            dedicaram tempo, ideias, sugestões e motivação para que este espaço se tornasse uma realidade.
                            Cada canto, cada detalhe e cada página reflete o empenho e a união dessa família espiritual.
                        </p>
                    </section>

                    <section>
                        <h2 className={heading}>A quem ajuda a construir</h2>
                        <p>
                            Agradecemos também a todos que, direta ou indiretamente, enviaram sugestões, compartilharam
                            cantos, corrigiram detalhes ou espalharam este projeto pelos grupos e comunidades. Vocês fazem
                            parte desta construção.
                        </p>
                        <Link
                            href="/contato"
                            className="mt-5 inline-block rounded-xl bg-amber-400 px-6 py-3 text-base font-semibold text-gray-900 transition-colors hover:bg-amber-300"
                        >
                            Enviar sugestão ou correção
                        </Link>
                    </section>

                    <p className="mt-10 border-t border-gray-200 pt-8">
                        Que este espaço continue ajudando ministérios de música, comunidades e celebrantes a viver com mais
                        profundidade a beleza da liturgia. E que, através de cada canto, muitos corações possam ser tocados
                        pela presença amorosa de Deus.
                    </p>

                    <p className={`${title} mt-8 text-right text-2xl font-semibold text-gray-900`}>
                        Robson Albuquerque
                        <span className="block text-xl text-amber-700">e a Juventude de Santa Maria (JSM)</span>
                    </p>
                </div>
            </article>

            <div className="mx-auto max-w-3xl">
                <SingingQuote />
            </div>

            <RelatedLinks
                heading="Continue com a gente"
                links={[
                    {
                        href: "/#roteiro",
                        label: "Cantos para a Missa",
                        text: "Escolha pelo tempo litúrgico e pelo momento da celebração.",
                    },
                    { href: "/sobre", label: "Nossa história", text: "Quem é a JSM e como o CantosJSM nasceu." },
                    { href: "/agenda-jsm", label: "Agenda JSM", text: "Acompanhe a programação da juventude." },
                ]}
            />
        </div>
    );
}
