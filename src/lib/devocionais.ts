import type { SongCategory } from "@/types/song";

/**
 * Páginas de cantos fora dos tempos litúrgicos (marianas, Espírito Santo, adoração, hinos, padroeiro).
 * Usadas por components/cantos/DevotionalPage.tsx.
 */
export type DevotionalKey = "marianas" | "espirito-santo" | "adoracao" | "hinos" | "padroeiro";

export interface DevotionalContent {
    category: SongCategory;
    /** Nome curto, usado nos links entre as páginas. */
    label: string;
    /** Rota atual da página (para o link "Outros cantos"). */
    href: string;
    /** Cor de fundo do topo. */
    color: string;
    title: string;
    lead: string;
    heading: string;
    intro: string[];
    when: { title: string; text: string; href?: string; link?: string }[];
    links: { href: string; label: string; text: string }[];
}

export const DEVOTIONAL: Record<DevotionalKey, DevotionalContent> = {
    marianas: {
        category: "marianas",
        label: "Cantos marianos",
        href: "/marianas",
        color: "#16264a",
        title: "Cantos Marianos",
        lead: "Cantos para louvar a Virgem Maria, mãe de Jesus e mãe da Igreja, em momentos de devoção, oração e celebração.",
        heading: "Cantar para a Mãe de Jesus",
        intro: [
            "Os cantos marianos expressam o amor do povo por Maria. Eles falam da fé de quem disse “sim” a Deus e, por isso, é modelo para quem quer seguir Jesus.",
            "Estão presentes na oração do terço, nas novenas, nas procissões e nas celebrações em honra de Nossa Senhora. Nas Missas, o canto deve combinar com o tempo litúrgico e com as leituras do dia.",
            "Aqui você encontra trechos permitidos de cantos marianos, organizados por nome e tom, para apoiar ministérios de música.",
        ],
        when: [
            {
                title: "Solenidades e festas de Maria",
                text: "A Imaculada Conceição (8 de dezembro), a Assunção (15 de agosto; no Brasil, celebrada no domingo a partir desse dia) e Nossa Senhora Aparecida (12 de outubro) pedem cantos marianos.",
                href: "/celebracoes/nossa-senhora-aparecida",
                link: "Ver Nossa Senhora Aparecida",
            },
            {
                title: "Advento e Natal",
                text: "Maria tem lugar especial na espera e no nascimento de Jesus. Em 1º de janeiro, a Igreja celebra Santa Maria, Mãe de Deus.",
                href: "/celebracoes/santa-maria-mae-de-deus",
                link: "Ver Santa Maria, Mãe de Deus",
            },
            {
                title: "Terço e novenas",
                text: "Maio é o mês de Maria, e outubro é o mês do Rosário. São épocas em que os cantos marianos aparecem muito.",
                href: "/guia-do-rosario",
                link: "Ver o Guia do Rosário",
            },
        ],
        links: [
            { href: "/guia-do-rosario", label: "Guia do Rosário", text: "Como rezar o terço, passo a passo." },
            { href: "/celebracoes/imaculada-conceicao", label: "Imaculada Conceição", text: "A solenidade de 8 de dezembro." },
            { href: "/celebracoes/nossa-senhora-aparecida", label: "Nossa Senhora Aparecida", text: "A padroeira do Brasil." },
        ],
    },
    "espirito-santo": {
        category: "espirito-santo",
        label: "Cantos ao Espírito Santo",
        href: "/espirito-santo",
        color: "#7f1d1d",
        title: "Cantos ao Espírito Santo",
        lead: "Cantos para invocar o Espírito Santo, pedindo luz, força e sabedoria para a Igreja e para cada fiel.",
        heading: "Vem, Espírito Santo",
        intro: [
            "O Espírito Santo é a terceira Pessoa da Santíssima Trindade. A Igreja o invoca para guiar a oração, abrir o coração à Palavra e dar força para a missão.",
            "Os cantos ao Espírito Santo aparecem em Pentecostes, nas celebrações de Crisma e de Batismo e em retiros e encontros de oração, quando a comunidade pede a sua presença.",
            "Aqui você encontra trechos permitidos de cantos ao Espírito Santo, organizados por nome e tom, para apoiar ministérios de música.",
        ],
        when: [
            {
                title: "Pentecostes",
                text: "Cinquenta dias depois da Páscoa. Na Missa do dia, a sequência “Veni, Sancte Spiritus” é cantada antes do Aleluia.",
                href: "/celebracoes/pentecostes",
                link: "Ver Pentecostes",
            },
            {
                title: "Crisma",
                text: "Na Crisma, o Espírito Santo é invocado sobre os confirmandos. Cantos de invocação são comuns nesta celebração.",
            },
            {
                title: "Encontros e retiros",
                text: "Muitas comunidades começam reuniões, ensaios e retiros com um canto ao Espírito Santo.",
            },
        ],
        links: [
            { href: "/celebracoes/pentecostes", label: "Pentecostes", text: "O que se celebra e como cantar." },
            { href: "/pascoa", label: "Cantos da Páscoa", text: "O tempo que termina em Pentecostes." },
            { href: "/guia-liturgico", label: "Guia litúrgico", text: "A função de cada canto da Missa." },
        ],
    },
    adoracao: {
        category: "adoracao",
        label: "Cantos de adoração",
        href: "/adoracao",
        color: "#451a03",
        title: "Cantos de Adoração",
        lead: "Cantos para rezar, louvar e contemplar diante do Santíssimo Sacramento.",
        heading: "Cantar diante do Senhor presente na Eucaristia",
        intro: [
            "Na adoração, a pessoa ou a comunidade permanece diante do Santíssimo Sacramento, em silêncio, em louvor e em oração. A música ajuda a rezar, mas não deve cobrir o silêncio.",
            "Os cantos de adoração costumam ser calmos e repetidos, para que todos possam rezá-los de coração. Entre os hinos mais tradicionais está o Tantum ergo, de São Tomás de Aquino, cantado na bênção com o Santíssimo.",
            "Aqui você encontra trechos permitidos de cantos de adoração. Este conteúdo serve à oração pessoal e comunitária e não substitui os cantos da Missa.",
        ],
        when: [
            {
                title: "Corpus Christi",
                text: "A solenidade em honra da Eucaristia. Em muitos lugares, a Missa é seguida de procissão com o Santíssimo.",
                href: "/celebracoes/corpus-christi",
                link: "Ver Corpus Christi",
            },
            {
                title: "Quinta-feira Santa",
                text: "Depois da Missa da Ceia do Senhor, a comunidade é convidada a permanecer em adoração.",
            },
            {
                title: "Sagrado Coração de Jesus",
                text: "A solenidade que honra o amor de Cristo pela humanidade, logo depois de Corpus Christi.",
                href: "/celebracoes/sagrado-coracao-de-jesus",
                link: "Ver Sagrado Coração de Jesus",
            },
        ],
        links: [
            { href: "/celebracoes/corpus-christi", label: "Corpus Christi", text: "O que se celebra e como cantar." },
            { href: "/tempo-comum/comunhao", label: "Cantos de comunhão", text: "Para a Missa, no Tempo Comum." },
            { href: "/guia-liturgico", label: "Guia litúrgico", text: "A função de cada canto da Missa." },
        ],
    },
    hinos: {
        category: "hinos",
        label: "Hinos",
        href: "/hinos",
        color: "#1f2937",
        title: "Hinos Católicos",
        lead: "Hinos tradicionais da Igreja, cantados há gerações em celebrações, solenidades e momentos de oração.",
        heading: "Cantos que atravessam gerações",
        intro: [
            "Um hino é um canto de louvor a Deus. A Igreja canta hinos desde os primeiros séculos, e vários deles chegaram até hoje, passando de geração em geração.",
            "Eles têm lugar em solenidades e festas, em procissões e em momentos de ação de graças. Antes de escolher, veja se o hino combina com o tempo litúrgico e com o que se celebra.",
            "Aqui você encontra trechos permitidos de hinos, organizados por nome e tom, para apoiar ministérios de música.",
        ],
        when: [
            {
                title: "Solenidades",
                text: "As maiores celebrações do ano pedem cantos festivos, e muitos hinos nasceram para elas.",
                href: "/formacao-liturgica/solenidades",
                link: "Ver as solenidades",
            },
            {
                title: "O Glória",
                text: "O Glória é um dos hinos mais antigos da Igreja e é cantado aos domingos fora do Advento e da Quaresma.",
                href: "/tempo-comum/gloria",
                link: "Ver cantos do Glória",
            },
            {
                title: "Santa Cecília",
                text: "Os músicos da Igreja celebram a sua padroeira em 22 de novembro.",
                href: "/formacao-liturgica/historias-dos-santos/cecilia",
                link: "Conhecer Santa Cecília",
            },
        ],
        links: [
            { href: "/formacao-liturgica/solenidades", label: "Solenidades", text: "As maiores celebrações do ano." },
            { href: "/formacao-liturgica/historias-dos-santos/cecilia", label: "Santa Cecília", text: "A padroeira dos músicos." },
            { href: "/guia-liturgico", label: "Guia litúrgico", text: "A função de cada canto da Missa." },
        ],
    },
    padroeiro: {
        category: "padroeiro-da-cidade",
        label: "Cantos ao padroeiro",
        href: "/padroeiro",
        color: "#78350f",
        title: "Cantos ao Padroeiro",
        lead: "Cantos ao padroeiro da cidade ou da comunidade, para festas, novenas e celebrações.",
        heading: "A festa do santo de casa",
        intro: [
            "O padroeiro é o santo, ou a invocação de Maria, escolhido como protetor de um lugar, como uma cidade ou uma paróquia. A comunidade se reconhece nele e o celebra com festa.",
            "Na liturgia, a data do padroeiro do lugar é celebrada como solenidade naquela comunidade. Costuma ter novena, Missa solene e, em muitos lugares, procissão.",
            "Aqui você encontra trechos permitidos de cantos ao padroeiro, organizados por nome e tom, para apoiar ministérios de música.",
        ],
        when: [
            {
                title: "Novena",
                text: "Os nove dias antes da festa são um tempo de preparação, com cantos que a comunidade já conhece.",
            },
            {
                title: "Procissão",
                text: "Prefira cantos simples e fáceis de cantar caminhando, com refrões que todos possam repetir.",
            },
            {
                title: "Conhecer o santo",
                text: "Quem canta melhor conhece a história de quem homenageia.",
                href: "/formacao-liturgica/historias-dos-santos",
                link: "Ver Histórias dos Santos",
            },
        ],
        links: [
            { href: "/formacao-liturgica/historias-dos-santos", label: "Histórias dos Santos", text: "Vidas que inspiram a fé." },
            { href: "/marianas", label: "Cantos marianos", text: "Muitas cidades têm Nossa Senhora como padroeira." },
            { href: "/formacao-liturgica/solenidades", label: "Solenidades", text: "As maiores celebrações do ano." },
        ],
    },
};
