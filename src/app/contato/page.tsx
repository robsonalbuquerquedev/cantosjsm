import type { Metadata } from "next";
import Image from "next/image";
import { Instagram } from "lucide-react";
import ContactForm from "@/components/contato/ContactForm";
import { RelatedLinks } from "@/components/institucional/Blocks";

const siteUrl = "https://cantosjsm.com.br";
const url = `${siteUrl}/contato`;
const name = "Contato";
const description =
    "Fale com a Juventude de Santa Maria: sugira cantos para a Missa, envie letras que faltam, aponte correções ou conte sua opinião sobre o CantosJSM.";
const image = { url: `${siteUrl}/og-image.png`, width: 1200, height: 630, alt: "Contato - CantosJSM" };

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

const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${url}#pagina`,
    url,
    name,
    description,
    inLanguage: "pt-BR",
    isPartOf: { "@id": `${siteUrl}/#site` },
    about: { "@id": `${siteUrl}/#organizacao` },
};

const instagrams = ["juventudesantamaria", "ismnbrasil"];

const title = "font-[family-name:var(--font-titulo)]";

export default function ContatoPage() {
    return (
        <div className="space-y-16 md:space-y-24">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <div className="grid gap-4 lg:grid-cols-2">
                <header className="flex flex-col rounded-3xl bg-[#16264a] px-5 py-8 text-white md:px-10 md:py-12">
                    <h1 className={`${title} text-4xl font-bold leading-[1.05] md:text-6xl`}>
                        Entre em contato com a JSM
                    </h1>

                    <p className="mt-6 text-lg leading-relaxed text-white/90">
                        Este espaço foi criado especialmente para receber suas{" "}
                        <strong className="font-semibold text-amber-300">sugestões de músicas</strong>, letras que ainda
                        não foram adicionadas e também{" "}
                        <strong className="font-semibold text-amber-300">feedbacks</strong> sobre o projeto CantosJSM.
                    </p>

                    <p className="mt-4 text-lg leading-relaxed text-white/90">
                        A JSM faz parte do carisma das Irmãs de Santa Maria — uma congregação presente no mundo todo — e
                        este site nasceu da nossa vivência real: sentimos diariamente a dificuldade de buscar cantos para
                        ensaios e missas. Se nos ajuda, certamente pode ajudar muitos outros ministérios.
                    </p>

                    {/* No celular a ilustração sai do caminho para o formulário chegar antes */}
                    <div className="mt-8 hidden flex-1 items-center justify-center lg:flex">
                        <Image src="/liturgia.png" alt="Ilustração litúrgica" width={250} height={250} className="drop-shadow-xl" />
                    </div>
                </header>

                <section
                    aria-label="Formulário de contato"
                    className="rounded-3xl border border-gray-200 bg-white p-5 md:p-10"
                >
                    <ContactForm />
                </section>
            </div>

            <section aria-labelledby="instagrams">
                <h2 id="instagrams" className={`${title} text-3xl font-bold text-gray-900`}>
                    Nossos Instagrams
                </h2>
                <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {instagrams.map((handle) => (
                        <li key={handle}>
                            <a
                                href={`https://www.instagram.com/${handle}/`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 rounded-3xl border border-gray-200 bg-white p-4 sm:gap-4 sm:p-5 transition-colors hover:border-amber-500 hover:bg-amber-50"
                            >
                                <span className="rounded-2xl bg-amber-400 p-3 text-gray-900">
                                    <Instagram size={24} aria-hidden="true" />
                                </span>
                                <span className="min-w-0 font-semibold text-gray-900 [overflow-wrap:anywhere] sm:text-lg">@{handle}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </section>

            <RelatedLinks
                heading="Continue navegando"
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
