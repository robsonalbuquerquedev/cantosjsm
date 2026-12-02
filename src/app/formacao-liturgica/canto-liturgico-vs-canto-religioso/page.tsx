import type { Metadata } from "next";
import Link from "next/link";
import PageIndex from "@/components/guias/PageIndex";
import { RelatedLinks } from "@/components/institucional/Blocks";

const siteUrl = "https://cantosjsm.com.br";
const url = `${siteUrl}/formacao-liturgica/canto-liturgico-vs-canto-religioso`;
const name = "Canto litúrgico × canto religioso: qual a diferença?";
const description =
    "Entenda a diferença entre o canto litúrgico, que serve ao rito da Missa, e o canto religioso, voltado à devoção, com exemplos em vídeo e uma tabela comparativa.";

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
const subheading = `${title} text-2xl font-bold text-amber-700`;
const row = "grid gap-4 md:grid-cols-[1fr_2fr] md:gap-12";
const prose = "max-w-2xl space-y-4";

const rows = [
    ["Serve diretamente ao rito litúrgico e à ação celebrativa da Missa", "Serve à devoção pessoal, à espiritualidade e à expressão livre da fé"],
    ["Está integrado à estrutura da Missa e aos seus momentos específicos", "É usado fora da liturgia, em encontros, retiros e momentos de oração"],
    ["Possui caráter comunitário, objetivo e eclesial", "Possui caráter mais subjetivo, afetivo e emocional"],
    ["Segue textos, tempos e momentos próprios do rito litúrgico", "Trabalha temas livres, ligados à experiência pessoal de fé"],
];

function Video({ src, poster, label }: { src: string; poster: string; label: string }) {
    return (
        <figure>
            {/* object-contain: o vídeo aparece inteiro, sem cortes */}
            <div className="aspect-video overflow-hidden rounded-3xl bg-gray-900">
                <video className="h-full w-full object-contain" controls preload="none" poster={poster} aria-label={label}>
                    <source src={src} type="video/mp4" />
                    Seu navegador não suporta a reprodução de vídeo.
                </video>
            </div>
        </figure>
    );
}

export default function CantoLiturgicoVsReligiosoPage() {
    return (
        <div className="space-y-12 md:space-y-20">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <header className="rounded-3xl bg-[#16264a] px-5 py-10 text-white md:px-12 md:py-14">
                <p>
                    <Link href="/formacao-liturgica" className="underline underline-offset-4 hover:text-white/80">
                        Formação litúrgica
                    </Link>
                </p>
                <h1 className={`${title} mt-4 text-4xl font-bold leading-[1.05] md:text-7xl`}>Canto Litúrgico × Canto Religioso</h1>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">Entenda a diferença entre o canto que serve diretamente à ação litúrgica da Igreja e o canto voltado à devoção religiosa.</p>
                <a href="#diferencas" className="mt-7 inline-block rounded-xl bg-amber-400 px-6 py-3 font-semibold text-gray-900 transition-colors hover:bg-amber-300">
                    Ver a tabela comparativa
                </a>
            </header>

            <PageIndex
                items={[
                    { id: "canto-liturgico", label: "Canto litúrgico" },
                    { id: "canto-religioso", label: "Canto religioso" },
                    { id: "diferencas", label: "Diferenças" },
                    { id: "conclusao", label: "Conclusão" },
                ]}
            />

            <section id="canto-liturgico" aria-labelledby="titulo-liturgico" className="scroll-mt-20 space-y-10">
                <div className={row}>
                    <h2 id="titulo-liturgico" className={heading}>O que é o Canto Litúrgico?</h2>
                    <div className={prose}>
                    <p className="text-lg leading-relaxed text-gray-800">O canto litúrgico nasce da própria Liturgia e existe para servi-la. Ele não é apenas um momento musical inserido na Missa, nem um recurso para “embelezar” a celebração. Pelo contrário, o canto litúrgico faz parte do rito e participa ativamente da ação celebrativa, ajudando a expressar, por meio da música, aquilo que a Igreja está celebrando em cada momento específico.</p>
                    <p className="text-lg leading-relaxed text-gray-800">Por isso, seu texto, sua melodia e seu ritmo não são escolhidos ao acaso. Tudo no canto litúrgico está profundamente ligado ao tempo litúrgico, à parte da Missa em que ele é executado e ao sentido espiritual daquele rito. Quando a assembleia canta unida, não está apenas cantando “sobre Deus”, mas rezando com a própria voz, tornando audível a fé da Igreja reunida.</p>
                    <p className="text-lg leading-relaxed text-gray-800">Diferente de outras formas de música religiosa, o canto litúrgico tem como finalidade principal favorecer a participação ativa de todos os fiéis, ajudando a assembleia a rezar como Corpo de Cristo. Ele conduz o coração, educa a escuta e cria um ambiente de oração que envolve toda a celebração, fazendo com que a Missa seja vivida não como um espetáculo, mas como um verdadeiro encontro com Deus.</p>
                    </div>
                </div>
                <div className={row}>
                    <h3 className={subheading}>Um exemplo concreto de Canto Litúrgico na Missa</h3>
                    <div className={prose}>
                    <p className="text-lg leading-relaxed text-gray-800">Para compreender verdadeiramente o que é o canto litúrgico, nada substitui a experiência concreta vivida dentro da celebração. Mais do que uma explicação teórica, é no contexto real da Missa que o canto revela sua função: acompanhar o rito, favorecer a oração da assembleia e ajudar todos a viverem aquele momento específico da Liturgia com profundidade e unidade.</p>
                    <p className="text-lg leading-relaxed text-gray-800">No vídeo abaixo, vemos um exemplo autêntico de canto litúrgico durante o momento do ofertório da Missa. Executado pela JSM na Catedral de Palmares, em Pernambuco, o canto <strong>“Sobe a Jerusalém”</strong> não aparece como uma apresentação musical, mas como parte integrante da ação litúrgica. A melodia, o texto e o clima orante acompanham o gesto da oferta, ajudando a assembleia a rezar enquanto o pão e o vinho são levados ao altar.</p>
                    <p className="text-lg leading-relaxed text-gray-800">Observar esse exemplo ajuda a perceber que o canto litúrgico não busca aplausos, destaque pessoal ou emoção isolada. Seu objetivo é conduzir o coração da comunidade ao mistério celebrado, respeitando o tempo litúrgico, o momento do rito e a participação de todos. Ao assistir, vale prestar atenção não apenas na música, mas na relação entre o canto, o altar, os gestos do sacerdote e a atitude orante da assembleia.</p>
                        <Video src="/videos/sobe-a-jerusalem-ofertorio.mp4" poster="/images/thumb-sobe-jerusalem.png" label="Sobe a Jerusalém, cantado pela JSM no ofertório da Missa" />
                    </div>
                </div>
            </section>

            <section id="canto-religioso" aria-labelledby="titulo-religioso" className="scroll-mt-20 space-y-10">
                <div className={row}>
                    <h2 id="titulo-religioso" className={heading}>O que é o Canto Religioso?</h2>
                    <div className={prose}>
                    <p className="text-lg leading-relaxed text-gray-800">O canto religioso é uma expressão legítima e profunda da fé pessoal e comunitária. Ele nasce da experiência individual com Deus, da devoção, dos sentimentos e da vivência espiritual de cada pessoa ou grupo. Por meio dele, o cristão manifesta alegria, confiança, gratidão, entrega e até mesmo suas fragilidades diante do Senhor, usando a música como linguagem do coração.</p>
                    <p className="text-lg leading-relaxed text-gray-800">Diferente do canto litúrgico, o canto religioso não está diretamente ligado à estrutura ritual da Missa. Por isso, ele encontra seu espaço natural em encontros de oração, retiros espirituais, momentos de adoração, novenas, grupos de jovens, formações, missões e ações evangelizadoras. Nessas ocasiões, a música ajuda a criar um ambiente fraterno, acolhedor e espontâneo, favorecendo a proximidade entre as pessoas e fortalecendo a vivência comunitária da fé.</p>
                    <p className="text-lg leading-relaxed text-gray-800">Isso não diminui sua importância. Pelo contrário, o canto religioso desempenha um papel fundamental na caminhada cristã, pois ajuda a alimentar a espiritualidade diária, fortalece vínculos, anima a missão e desperta o desejo de seguir Jesus com mais entusiasmo. O essencial é compreender que cada tipo de canto tem seu lugar próprio, sua função e seu contexto adequado dentro da vida da Igreja.</p>
                    </div>
                </div>
                <div className={row}>
                    <h3 className={subheading}>Um exemplo concreto de Canto Religioso</h3>
                    <div className={prose}>
                    <p className="text-lg leading-relaxed text-gray-800">Para entender melhor o canto religioso, é importante observá-lo em seu ambiente próprio, marcado pela fraternidade, pela espontaneidade e pela partilha da fé. Diferente da Missa, esses momentos não seguem um rito fixo, permitindo que a música acompanhe a alegria do encontro, a convivência e a experiência comunitária.</p>
                    <p className="text-lg leading-relaxed text-gray-800">No vídeo abaixo, a JSM aparece em um momento de descontração e fraternidade no Centro de Treinamento, em Palmares – Pernambuco. A canção <strong>“A Escolhida”</strong> é cantada em um ambiente acolhedor, com a presença de diversas congregações religiosas, expressando de forma simples e alegre a vivência da fé fora da ação litúrgica. Esse é um exemplo claro de como o canto religioso fortalece laços, anima o espírito e cria comunhão.</p>
                        <Video src="/videos/a-escolhida-ct-palmares.mp4" poster="/images/thumb-a-escolhida.png" label="A Escolhida, cantada pela JSM em um momento de fraternidade" />
                    </div>
                </div>
            </section>

            <section id="diferencas" aria-labelledby="titulo-diferencas" className="scroll-mt-20">
                <h2 id="titulo-diferencas" className={heading}>Principais diferenças entre o Canto Litúrgico e o Canto Religioso</h2>
                <div className="mt-6 max-w-2xl space-y-4">
                    <p className="text-lg leading-relaxed text-gray-800">Compreender as diferenças entre o canto litúrgico e o canto religioso é essencial para uma participação mais consciente e madura na vida da Igreja. Muitas dúvidas e conflitos pastorais surgem justamente porque essas duas realidades são confundidas, como se fossem a mesma coisa. No entanto, embora ambas expressem a fé cristã e tenham grande valor espiritual, cada uma possui finalidade, linguagem e contexto próprios.</p>
                    <p className="text-lg leading-relaxed text-gray-800">O canto litúrgico está diretamente ligado à ação ritual da Missa. Ele serve ao rito, acompanha momentos específicos da celebração e ajuda toda a assembleia a rezar como Igreja. Já o canto religioso nasce da experiência pessoal ou comunitária de fé e encontra seu espaço fora da ação litúrgica, em encontros, retiros, momentos fraternos e iniciativas de evangelização. Quando essa distinção é respeitada, a Liturgia se torna mais fiel à sua natureza e a vivência espiritual dos fiéis se enriquece.</p>
                    <p className="text-lg leading-relaxed text-gray-800">A tabela abaixo ajuda a visualizar de forma simples e objetiva essas diferenças, deixando claro que não se trata de dizer que um canto é “melhor” que o outro, mas de reconhecer que cada um tem seu lugar adequado. Esse discernimento evita abusos, favorece a unidade da assembleia e contribui para celebrações mais profundas, organizadas e verdadeiramente orantes.</p>
                </div>

                <div className="mt-8 overflow-x-auto rounded-3xl border border-gray-200 bg-white">
                    <table className="w-full min-w-[34rem] text-left">
                        <caption className="sr-only">Comparação entre canto litúrgico e canto religioso</caption>
                        <thead className="bg-amber-100">
                            <tr>
                                <th scope="col" className={`${title} p-4 text-xl font-bold text-amber-900`}>Canto Litúrgico</th>
                                <th scope="col" className={`${title} p-4 text-xl font-bold text-amber-900`}>Canto Religioso</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {rows.map(([a, b]) => (
                                <tr key={a}>
                                    <td className="w-1/2 p-4 align-top text-gray-800">{a}</td>
                                    <td className="w-1/2 p-4 align-top text-gray-800">{b}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            <section id="conclusao" aria-label="Conclusão" className="scroll-mt-20 max-w-2xl space-y-4">
                <p className="text-lg leading-relaxed text-gray-800">O canto litúrgico e o canto religioso possuem grande valor na vida da Igreja, cada um à sua maneira e em seu contexto próprio. Quando compreendemos essa diferença, deixamos de fazer comparações inadequadas e passamos a enxergar a riqueza de cada expressão musical como um dom colocado a serviço da fé. A Liturgia ganha mais profundidade quando é respeitada em sua linguagem própria, e a vivência espiritual cotidiana se fortalece quando encontra espaços livres para a expressão pessoal e comunitária da fé.</p>
                    <p className="text-lg leading-relaxed text-gray-800">Conhecer a finalidade de cada tipo de canto ajuda equipes de música, agentes de pastoral e toda a assembleia a fazer escolhas mais conscientes e coerentes, evitando improvisações que empobrecem a celebração. Quando cada canto ocupa o seu lugar correto, a Missa se torna mais orante, mais participativa e mais fiel ao mistério que celebra, conduzindo os fiéis a um encontro verdadeiro com Deus e com a comunidade reunida.</p>
                <p className="text-lg leading-relaxed text-gray-800">
                    A Liturgia é um grande caminho pedagógico da fé, no qual gestos, símbolos, palavras e cantos caminham juntos para formar o coração cristão. Se você deseja continuar aprofundando esse itinerário e compreender como a Igreja celebra os mistérios da fé ao longo do ano, vale a pena conhecer também o artigo sobre o significado do <Link href="/formacao-liturgica/dia-de-reis" className="font-semibold text-amber-800 underline decoration-amber-400 decoration-2 underline-offset-4 hover:text-amber-700">Dia de Reis</Link>, que ajuda a perceber como a música, os símbolos e a Liturgia se unem para anunciar Cristo ao mundo.
                </p>
            </section>

            <RelatedLinks
                heading="Continue estudando"
                links={[
                    { href: "/formacao-liturgica/dia-de-reis", label: "Dia de Reis", text: "Como música, símbolos e liturgia anunciam Cristo ao mundo." },
                    { href: "/guia-liturgico", label: "Guia litúrgico", text: "A função de cada canto da Missa." },
                    { href: "/formacao-liturgica", label: "Mais temas", text: "Celebrações do ano e outros assuntos." },
                ]}
            />
        </div>
    );
}
