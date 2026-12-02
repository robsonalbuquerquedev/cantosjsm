import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageIndex from "@/components/guias/PageIndex";
import { RelatedLinks } from "@/components/institucional/Blocks";

const siteUrl = "https://cantosjsm.com.br";
const url = `${siteUrl}/formacao-liturgica/gestos-da-missa`;
const name = "Gestos da Missa: posturas, sinais e o valor do silêncio";
const description =
    "Entenda os gestos, posturas e atitudes corporais que expressam a fé durante a Missa e descubra por que o silêncio é tão importante.";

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

const postures = [
    {
        "name": "Em pé",
        "text": "é a postura da ressurreição, da prontidão e do respeito. Permanecer em pé durante o Evangelho e as principais orações expressa atenção, disponibilidade e abertura à Palavra de Deus.",
        "src": "/images/empe.png",
        "alt": "Fiéis em pé durante a celebração litúrgica"
    },
    {
        "name": "Sentado",
        "text": "representa a atitude de escuta serena e acolhedora. Ao sentar-se para ouvir as leituras e a homilia, o fiel assume a postura do discípulo que aprende, reflete e permite que a Palavra transforme o coração.",
        "src": "/images/sentado.jpg",
        "alt": "Fiéis sentados ouvindo a Palavra de Deus"
    },
    {
        "name": "Ajoelhado",
        "text": "é um dos gestos mais expressivos da tradição cristã, simbolizando adoração, humildade e reconhecimento da presença real de Deus. Especialmente na Eucaristia, ajoelhar-se é uma profissão silenciosa de fé.",
        "src": "/images/ajoelhado.jpg",
        "alt": "Fiéis ajoelhados em adoração eucarística"
    },
    {
        "name": "Sinal da Cruz",
        "text": "é o gesto que marca o início e o fim das celebrações e orações. Ao traçar a cruz sobre o próprio corpo, o cristão recorda a Trindade e renova sua identidade batismal.",
        "src": "/images/sinaldacruz.jpg",
        "alt": "Sinal da Cruz durante a liturgia"
    },
    {
        "name": "Inclinação",
        "text": "mesmo sendo um gesto simples e discreto, possui profundo valor espiritual. A inclinação do corpo expressa reverência, respeito e amor diante de Deus, do altar ou do nome de Jesus. É um gesto silencioso que ensina humildade e interioridade, mesmo sem qualquer representação visual.",
        "src": null,
        "alt": null
    }
];

export default function GestosDaMissaPage() {
    return (
        <div className="space-y-12 md:space-y-20">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <header className="rounded-3xl bg-[#16264a] px-5 py-10 text-white md:px-12 md:py-14">
                <p>
                    <Link href="/formacao-liturgica" className="underline underline-offset-4 hover:text-white/80">
                        Formação litúrgica
                    </Link>
                </p>
                <h1 className={`${title} mt-4 text-5xl font-bold leading-[1.05] md:text-7xl`}>Gestos da Missa</h1>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">Entenda os gestos, posturas e atitudes corporais que expressam a fé durante a Missa e descubra por que o silêncio é tão importante.</p>
            </header>

            <section className="max-w-3xl space-y-4 text-xl leading-relaxed text-gray-800 md:text-2xl md:leading-relaxed">
                <p>Na Missa, não rezamos apenas com palavras. A Liturgia envolve a pessoa por inteiro, incluindo o corpo, os sentidos e a atenção interior. Cada gesto, postura e atitude corporal possui um significado e expressa aquilo que a Igreja acredita e celebra. Ao longo da história, esses sinais foram sendo transmitidos para ajudar os fiéis a viver a fé de forma concreta e participativa.</p>
                <p>Quando participamos da celebração com atenção aos gestos litúrgicos, a Missa deixa de ser apenas algo externo ou repetitivo e se transforma em um verdadeiro encontro com Deus. Entender o sentido de cada gesto ajuda o fiel a rezar com mais consciência, a se unir à assembleia e a viver a Liturgia não como espectador, mas como participante ativo do mistério celebrado.</p>
            </section>

            <PageIndex
                items={[
                    { id: "corpo", label: "O corpo também reza" },
                    { id: "posturas", label: "Gestos e posturas" },
                    { id: "silencio", label: "Silêncio" },
                    { id: "atitude", label: "Atitude interior" },
                ]}
            />

            <section id="corpo" aria-labelledby="t-corpo" className={`${row} scroll-mt-20`}>
                <h2 id="t-corpo" className={heading}>O corpo também reza</h2>
                <div className={prose}>
                    <p>A Liturgia envolve a pessoa por completo. Corpo, mente e coração não rezam separadamente, mas formam uma única oração oferecida a Deus. Por isso, na celebração da Missa, os gestos e as posturas corporais não são detalhes secundários ou simples formalidades, mas fazem parte essencial da forma como a Igreja reza e expressa sua fé.</p>
                    <p>Quando o fiel se levanta, se ajoelha, faz o sinal da cruz ou inclina a cabeça, o corpo acompanha aquilo que o coração acredita. Esses gestos ajudam a interiorizar a oração, educam a fé e favorecem uma participação mais consciente e respeitosa. A repetição desses sinais ao longo das celebrações cria um verdadeiro aprendizado espiritual, onde o corpo também aprende a rezar.</p>
                    <p>Compreender que o corpo faz parte da oração transforma a maneira de viver a Liturgia. A Missa deixa de ser apenas algo que se assiste e passa a ser uma experiência vivida com atenção, reverência e entrega. Assim, cada gesto se torna um meio concreto de encontro com Deus e de comunhão com toda a assembleia reunida.</p>
                </div>
            </section>

            <section id="posturas" aria-labelledby="t-posturas" className="scroll-mt-20">
                <h2 id="t-posturas" className={heading}>Principais gestos e posturas na Liturgia</h2>
                <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-gray-800">
                    <p>Na celebração litúrgica, o corpo não é um simples espectador, mas um verdadeiro participante da oração. As posturas assumidas durante a Missa ajudam os fiéis a entrar mais profundamente no mistério celebrado, educando o coração e a mente para uma participação mais consciente, ativa e frutuosa. Ao longo dos séculos, a Igreja reconheceu que esses gestos falam uma linguagem universal, capaz de expressar fé, respeito, escuta e adoração sem a necessidade de palavras.</p>
                    <p>Cada postura corporal possui um significado espiritual próprio e está ligada a momentos específicos da celebração. Quando compreendemos esses significados, deixamos de apenas repetir movimentos e passamos a vivê-los como verdadeiros atos de oração. Assim, o gesto externo se transforma em experiência interior, fortalecendo o vínculo com Deus e com a comunidade reunida.</p>
                </div>
                <ul className="mt-8 grid gap-4 md:grid-cols-2">
                    {postures.map((item) => (
                        <li key={item.name} className="overflow-hidden rounded-3xl border border-gray-200 bg-white">
                            {item.src && (
                                <Image src={item.src} alt={item.alt!} width={800} height={450} className="aspect-video w-full object-cover" />
                            )}
                            <div className="p-6">
                                <h3 className={`${title} text-2xl font-bold text-amber-700`}>{item.name}</h3>
                                <p className="mt-2 leading-relaxed text-gray-800">{item.text}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </section>

            <section id="silencio" aria-labelledby="t-silencio" className={`${row} scroll-mt-20`}>
                <h2 id="t-silencio" className={heading}>A importância do silêncio na Liturgia</h2>
                <div className={prose}>
                    <p>O silêncio na Missa não é ausência de som, nem um simples intervalo entre uma oração e outra. Ele é um espaço sagrado, cuidadosamente previsto pela liturgia, para que o coração do fiel possa escutar aquilo que Deus deseja comunicar. Em um mundo marcado pelo excesso de ruídos, informações e distrações, o silêncio litúrgico se torna um verdadeiro convite à interioridade, ajudando cada pessoa a sair da superficialidade e a entrar em um diálogo profundo com o Senhor.</p>
                    <p>Após a proclamação da Palavra, durante a oração pessoal ou depois da Comunhão, o silêncio permite que aquilo que foi ouvido não permaneça apenas na mente, mas desça até o coração. É nesse recolhimento que a Palavra de Deus cria raízes, ilumina a vida concreta e provoca conversão. Sem esse tempo de pausa interior, a Missa corre o risco de ser percebida apenas como uma sequência de textos e ritos, perdendo sua força transformadora.</p>
                    <p>Quando o silêncio é vivido com consciência, ele se torna um verdadeiro ato de fé. O fiel aprende a escutar mais do que falar, a acolher mais do que pedir, e a reconhecer que Deus também se manifesta na quietude. Assim, o silêncio não empobrece a celebração, mas a completa, tornando a Missa um encontro real, pessoal e profundo com o próprio Deus.</p>
                </div>
            </section>

            <section id="atitude" aria-labelledby="t-atitude" className={`${row} scroll-mt-20`}>
                <h2 id="t-atitude" className={heading}>Gestos exteriores e atitude interior</h2>
                <div className={prose}>
                    <p>Na Liturgia, os gestos exteriores nunca são um fim em si mesmos. Eles só alcançam seu verdadeiro sentido quando nascem de uma atitude interior autêntica, marcada pela fé, pela escuta e pelo desejo sincero de encontro com Deus. Levantar-se, ajoelhar-se, fazer o sinal da cruz ou cantar não são simples movimentos do corpo, mas expressões visíveis de uma realidade invisível que acontece no coração do fiel. Quando essa unidade se rompe, corre-se o risco de transformar a celebração em um conjunto de ações automáticas, vazias de significado espiritual.</p>
                    <p>Participar bem da Missa, portanto, não depende apenas de “fazer corretamente” os gestos, mas de unir aquilo que se faz com aquilo que se acredita e se vive. A Liturgia educa o cristão exatamente nesse caminho: ajuda a alinhar corpo, mente e coração em uma única oração. Quando os gestos são acompanhados por uma atitude interior sincera, eles se tornam verdadeiros instrumentos de encontro com Deus e de comunhão com a assembleia reunida.</p>
                    <p>
                        Essa harmonia entre exterior e interior também se manifesta de modo muito claro no canto litúrgico. Cantar na Missa não é apenas preencher o silêncio ou embelezar a celebração, mas rezar com a voz aquilo que o coração acredita. Para aprofundar ainda mais esse tema e compreender melhor essa diferença essencial, vale a pena ler o artigo sobre{" "}
                        <Link href="/formacao-liturgica/canto-liturgico-vs-canto-religioso" className="font-semibold text-amber-800 underline decoration-amber-400 decoration-2 underline-offset-4 hover:text-amber-700">
                            canto litúrgico e canto religioso
                        </Link>
                        , que aprofunda como a atitude interior transforma o canto em verdadeira oração.
                    </p>
                </div>
            </section>

            <RelatedLinks
                heading="Continue estudando"
                links={[
                    { href: "/formacao-liturgica/simbolos-da-liturgia", label: "Símbolos da Liturgia", text: "Objetos, cores e sinais usados nas celebrações." },
                    { href: "/formacao-liturgica/canto-liturgico-vs-canto-religioso", label: "Canto litúrgico × religioso", text: "Entenda a diferença antes de montar o repertório." },
                    { href: "/guia-liturgico", label: "Guia litúrgico", text: "A função de cada canto da Missa." },
                ]}
            />
        </div>
    );
}
