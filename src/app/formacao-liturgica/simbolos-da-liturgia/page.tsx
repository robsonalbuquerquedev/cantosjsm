import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageIndex from "@/components/guias/PageIndex";
import { RelatedLinks } from "@/components/institucional/Blocks";
import { colorOfDay, todayInBrazil } from "@/lib/liturgia";

// Atualiza a cada hora para destacar a cor do dia.
export const revalidate = 3600;

const siteUrl = "https://cantosjsm.com.br";
const url = `${siteUrl}/formacao-liturgica/simbolos-da-liturgia`;
const name = "Símbolos da Liturgia: objetos, cores e sinais da Missa";
const description =
    "Descubra o significado dos objetos, das cores e dos sinais usados nas celebrações litúrgicas e como eles ajudam a Igreja a rezar.";

export const metadata: Metadata = {
    title: name, // o layout acrescenta " | CantosJSM"
    description,
    alternates: { canonical: url },
    openGraph: { title: name, description, url, siteName: "CantosJSM", type: "article", locale: "pt_BR" },
    twitter: { card: "summary_large_image", title: name, description },
};

const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#artigo`,
    mainEntityOfPage: url,
    headline: name,
    description,
    inLanguage: "pt-BR",
    author: { "@id": `${siteUrl}/#organizacao` },
    publisher: { "@id": `${siteUrl}/#organizacao` },
    isPartOf: { "@id": `${siteUrl}/#site` },
};

const title = "font-[family-name:var(--font-titulo)]";
const heading = `${title} text-3xl font-bold text-gray-900 md:text-4xl`;
const row = "grid gap-4 md:grid-cols-[1fr_2fr] md:gap-12";
const prose = "max-w-2xl space-y-4 text-lg leading-relaxed text-gray-800";

const objects = [
    {
        "src": "/images/altar.png",
        "alt": "Altar litúrgico, centro da celebração e símbolo de Cristo",
        "name": "Altar",
        "text": "representa o próprio Cristo e é o centro da celebração eucarística."
    },
    {
        "src": "/images/calice.png",
        "alt": "Cálice litúrgico utilizado na Eucaristia",
        "name": "Cálice",
        "text": "recebe o vinho que se torna o Sangue de Cristo durante a Eucaristia."
    },
    {
        "src": "/images/velas.png",
        "alt": "Velas acesas na celebração litúrgica",
        "name": "Velas",
        "text": "simbolizam Cristo, a luz do mundo, que ilumina toda a humanidade."
    }
];

/** `key` liga a cor ao calendário do site; `swatch` é a cor mostrada. */
const colors = [
    { key: "branco", swatch: "#ffffff", name: "Branco", text: "O branco é a cor da alegria, da luz e da ressurreição. É utilizado nas grandes festas do Senhor, como o Natal e a Páscoa, e também nas celebrações de santos que não foram mártires, expressando pureza e vitória da vida sobre a morte." },
    { key: "verde", swatch: "#1f6143", name: "Verde", text: "O verde simboliza a esperança e o crescimento espiritual. Ele aparece no Tempo Comum, lembrando que a fé precisa ser cultivada todos os dias, como uma planta que cresce lentamente, mas de forma constante." },
    { key: "roxo", swatch: "#533284", name: "Roxo", text: "O roxo é a cor da preparação, da conversão e do silêncio interior. Utilizado no Advento e na Quaresma, ele convida o fiel à reflexão, ao arrependimento e à espera confiante pela vinda do Senhor." },
    { key: "vermelho", swatch: "#9b1c25", name: "Vermelho", text: "O vermelho recorda o fogo do Espírito Santo e o sangue dos mártires. É usado nas celebrações de Pentecostes, na Paixão do Senhor e nas festas dos santos que deram a vida por amor a Cristo." },
    { key: "rosa", swatch: "#d9608f", name: "Rosa", text: "O rosa aparece em momentos especiais do Advento e da Quaresma, lembrando que a alegria já se aproxima, mesmo em tempos de espera e penitência." },
    { key: "preto", swatch: "#111827", name: "Preto", text: "O preto é sinal de luto e oração pelos falecidos. Seu uso recorda a seriedade da morte cristã, vivida à luz da esperança na ressurreição." },
];

const dots = ["#ffffff", "#1f6143", "#533284", "#9b1c25", "#d9608f", "#111827"];

export default function SimbolosDaLiturgiaPage() {
    const todayColor = colorOfDay(todayInBrazil());

    return (
        <div className="space-y-12 md:space-y-20">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <header className="rounded-3xl bg-[#16264a] px-5 py-10 text-white md:px-12 md:py-14">
                <p>
                    <Link href="/formacao-liturgica" className="underline underline-offset-4 hover:text-white/80">
                        Formação litúrgica
                    </Link>
                </p>
                <h1 className={`${title} mt-4 text-5xl font-bold leading-[1.05] md:text-7xl`}>Símbolos da Liturgia</h1>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">Descubra o significado dos objetos, cores e sinais usados nas celebrações litúrgicas e aprenda como eles ajudam a Igreja a rezar com o corpo, os sentidos e o coração.</p>
                <div aria-hidden="true" className="mt-8 flex gap-3">
                    {dots.map((c) => (
                        <span key={c} className="h-8 w-8 rounded-full ring-2 ring-white/40 md:h-10 md:w-10" style={{ backgroundColor: c }} />
                    ))}
                </div>
            </header>

            <section className="max-w-3xl space-y-4 text-xl leading-relaxed text-gray-800 md:text-2xl md:leading-relaxed">
                <p>A Liturgia da Igreja fala muito além das palavras. Ela se comunica por meio de sinais visíveis que ajudam os fiéis a compreender e viver o mistério da fé. Cada objeto, cada cor e cada gesto presente na celebração possui um significado profundo, pensado para conduzir o coração à oração e ao encontro com Deus.</p>
                <p>Conhecer os símbolos da Liturgia é aprender a “ler” a celebração com mais atenção e participação. Quando entendemos o que eles representam, a Missa deixa de ser apenas algo que assistimos e passa a ser uma experiência vivida com o corpo, os sentidos e a alma, fortalecendo nossa fé e nossa comunhão com a Igreja.</p>
            </section>

            <PageIndex
                items={[
                    { id: "objetos", label: "Objetos litúrgicos" },
                    { id: "cores", label: "Cores litúrgicas" },
                    { id: "sinais", label: "Sinais e gestos" },
                ]}
            />

            <section id="objetos" aria-labelledby="t-objetos" className="scroll-mt-20">
                <h2 id="t-objetos" className={heading}>Objetos Litúrgicos</h2>
                <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-gray-800">
                    <p>Os objetos usados na Liturgia não são simples elementos decorativos. Eles fazem parte da linguagem simbólica da Igreja e ajudam os fiéis a compreender, com os olhos e o coração, o mistério que está sendo celebrado. Cada objeto litúrgico possui um significado espiritual profundo e está diretamente ligado à fé cristã e à presença real de Cristo na celebração.</p>
                    <p>Ao conhecer melhor esses objetos, o fiel passa a participar da Missa de forma mais consciente e ativa. O altar, o cálice e as velas, por exemplo, não estão ali por acaso: eles expressam visualmente aquilo que a Igreja crê e celebra desde os primeiros séculos do cristianismo.</p>
                </div>
                <ul className="mt-8 grid gap-4 sm:grid-cols-3">
                    {objects.map((item) => (
                        <li key={item.name}>
                            <figure className="h-full overflow-hidden rounded-3xl border border-gray-200 bg-white">
                                <Image src={item.src} alt={item.alt} width={300} height={300} className="aspect-square w-full object-cover" />
                                <figcaption className="p-5 leading-relaxed text-gray-800">
                                    <strong className={`${title} block text-2xl text-amber-700`}>{item.name}</strong>
                                    {item.text}
                                </figcaption>
                            </figure>
                        </li>
                    ))}
                </ul>
            </section>

            <section id="cores" aria-labelledby="t-cores" className="scroll-mt-20">
                <h2 id="t-cores" className={heading}>Cores Litúrgicas</h2>
                <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-gray-800">
                    <p>As cores litúrgicas são uma forma simples e profunda de a Igreja ensinar e conduzir os fiéis ao longo do Ano Litúrgico. Elas ajudam a criar o clima espiritual de cada celebração e permitem que, mesmo sem muitas palavras, o fiel compreenda se está vivendo um tempo de alegria, de espera, de conversão ou de festa.</p>
                    <p>Cada cor utilizada na Liturgia possui um significado próprio e está ligada a momentos específicos da vida da Igreja. Ao observar as vestes do sacerdote e a ornamentação do altar, o fiel é convidado a entrar em sintonia com o mistério celebrado, rezando também com os olhos e com a sensibilidade.</p>
                </div>
                <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {colors.map((item) => (
                        <li key={item.key} className="overflow-hidden rounded-3xl border border-gray-200 bg-white">
                            <div className="h-5" style={{ backgroundColor: item.swatch, borderBottom: "1px solid #e5e7eb" }} />
                            <div className="p-6">
                                <h3 className={`${title} text-2xl font-bold text-gray-900`}>
                                    {item.name}
                                    {item.key === todayColor && (
                                        <span className="ml-2 rounded-full bg-amber-400 px-2.5 py-0.5 align-middle font-sans text-sm font-semibold">Hoje</span>
                                    )}
                                </h3>
                                <p className="mt-2 leading-relaxed text-gray-700">{item.text}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </section>

            <section id="sinais" aria-labelledby="t-sinais" className={`${row} scroll-mt-20`}>
                <h2 id="t-sinais" className={heading}>Sinais e Gestos</h2>
                <div className={prose}>
                    <p>Na Liturgia, não é apenas a voz que reza, mas também o corpo inteiro. A Igreja ensina que os gestos litúrgicos possuem um valor espiritual profundo, pois ajudam o fiel a expressar exteriormente aquilo que acredita interiormente. Ao fazer o sinal da cruz, ajoelhar-se, levantar-se ou inclinar a cabeça, o cristão participa da celebração de forma mais consciente, ativa e verdadeira.</p>
                    <p>Esses sinais não são movimentos automáticos ou simples formalidades. Eles educam a fé, criam unidade entre os fiéis e ajudam a assembleia a viver a Missa como um único corpo em oração. Quando todos realizam os mesmos gestos no mesmo momento, a Liturgia se torna uma experiência comunitária, onde cada pessoa reza junto com a Igreja inteira.</p>
                    <p>
                        Compreender o significado dos gestos da Missa transforma completamente a participação na celebração. Aquilo que antes era feito por hábito passa a ser vivido com sentido e profundidade. Por isso, este tema merece um olhar ainda mais atento e detalhado, que você pode encontrar no artigo específico sobre os{" "}
                        <Link href="/formacao-liturgica/gestos-da-missa" className="font-semibold text-amber-800 underline decoration-amber-400 decoration-2 underline-offset-4 hover:text-amber-700">
                            gestos da Missa
                        </Link>
                        , onde cada sinal é explicado com calma, clareza e riqueza espiritual.
                    </p>
                </div>
            </section>

            <RelatedLinks
                heading="Continue estudando"
                links={[
                    { href: "/formacao-liturgica/gestos-da-missa", label: "Gestos da Missa", text: "Posturas, sinais e o valor do silêncio." },
                    { href: "/guia-liturgico", label: "Guia litúrgico", text: "A função de cada canto da Missa." },
                    { href: "/formacao-liturgica", label: "Mais temas", text: "Celebrações do ano e outros assuntos." },
                ]}
            />
        </div>
    );
}
