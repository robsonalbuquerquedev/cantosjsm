/** Páginas de celebrações. O `name` deve ser igual ao nome no calendário (lib/liturgia.ts). */
export interface CelebrationPage {
    slug: string;
    name: string;
    description: string;
    /** Quando acontece */
    when: string;
    /** O que se celebra */
    about: string[];
    /** O que muda nos cantos */
    music: { text: string; href?: string; link?: string }[];
}

export const CELEBRATIONS: CelebrationPage[] = [
    {
        slug: "imaculada-conceicao",
        name: "Imaculada Conceição",
        description: "O que a Igreja celebra na Imaculada Conceição, quando acontece e como escolher os cantos da Missa nesta solenidade do Advento.",
        when: "8 de dezembro. Quando o dia 8 cai em domingo do Advento, a solenidade passa para o dia 9.",
        about: [
            "A Igreja celebra que Maria, escolhida para ser Mãe do Salvador, foi preservada do pecado original desde o primeiro instante de sua existência, pela graça de Cristo. O dogma foi proclamado pelo Papa Pio IX em 1854.",
            "É uma solenidade mariana dentro do Advento: Maria é a primeira a esperar e a acolher o Senhor, e por isso a celebração combina bem com o tempo.",
        ],
        music: [
            { text: "Por ser solenidade, o Glória é cantado, mesmo no Advento.", href: "/advento/gloria", link: "Ver cantos do Glória no Advento" },
            { text: "Os cantos de entrada e de comunhão podem ser marianos, mantendo o tom de espera do Advento.", href: "/marianas", link: "Ver cantos marianos" },
            { text: "Nas solenidades também se reza o Creio, o que não ocorre em dia de semana comum." },
        ],
    },
    {
        slug: "nossa-senhora-de-guadalupe",
        name: "Nossa Senhora de Guadalupe",
        description: "Quem é Nossa Senhora de Guadalupe, quando é celebrada e como cantar nesta memória mariana durante o Advento.",
        when: "12 de dezembro. Quando cai em domingo, prevalece o domingo do Advento.",
        about: [
            "Nossa Senhora de Guadalupe é lembrada a partir das aparições de Maria a São Juan Diego, no México, em 1531. Ela é muito querida em toda a América Latina.",
            "A celebração acontece dentro do Advento, por isso os cantos devem manter o clima de espera do tempo.",
        ],
        music: [
            { text: "O grau da celebração (memória, festa) varia conforme o calendário da sua diocese. Confira-o antes de decidir sobre o Glória." },
            { text: "Cantos marianos servem bem à entrada e à comunhão.", href: "/marianas", link: "Ver cantos marianos" },
        ],
    },
    {
        slug: "gaudete",
        name: "3º Domingo do Advento (Gaudete)",
        description: "O que é o domingo Gaudete, o 3º do Advento, por que se fala em alegria e como escolher os cantos desta celebração.",
        when: "Terceiro domingo do Advento, duas semanas antes do Natal.",
        about: [
            "“Gaudete” significa “Alegrai-vos”, primeira palavra da antífona de entrada, tirada da carta de São Paulo aos Filipenses (4,4). Mesmo no tempo de espera, a Igreja lembra que o Senhor está próximo.",
            "Neste domingo pode-se usar a cor rosa, e na coroa do Advento acende-se a vela rosa.",
        ],
        music: [
            { text: "Como em todo domingo do Advento, o Glória não é cantado.", href: "/advento/entrada", link: "Ver cantos de entrada do Advento" },
            { text: "Escolha cantos de alegria serena, que falam da proximidade do Senhor, sem antecipar a festa do Natal." },
        ],
    },
    {
        slug: "natal-do-senhor",
        name: "Natal do Senhor",
        description: "O que se celebra no Natal do Senhor, as quatro Missas do dia 25 e como escolher os cantos, com o retorno do Glória.",
        when: "25 de dezembro. A Igreja prevê quatro Missas: da vigília, da noite, da aurora e do dia.",
        about: [
            "O Natal celebra o nascimento de Jesus, Deus que se faz um de nós. É solenidade e abre o Tempo do Natal.",
            "Depois das semanas do Advento, a alegria se manifesta com todo o seu brilho nos cantos e no Glória.",
        ],
        music: [
            { text: "O Glória volta a ser cantado, lembrando o hino dos anjos em Belém.", href: "/natal/gloria", link: "Ver cantos do Glória no Natal" },
            { text: "Cantos de entrada alegres e festivos abrem a celebração.", href: "/natal/entrada", link: "Ver cantos de entrada do Natal" },
            { text: "Há espaço para a ternura da comunhão e da adoração ao Menino.", href: "/natal/comunhao", link: "Ver cantos de comunhão do Natal" },
        ],
    },
    {
        slug: "sagrada-familia",
        name: "Sagrada Família",
        description: "Quando é a festa da Sagrada Família, o que se celebra e como escolher os cantos desta Missa no Tempo do Natal.",
        when: "Domingo dentro da oitava do Natal. Se não houver domingo entre 26 e 31 de dezembro, acontece em 30 de dezembro.",
        about: [
            "A festa propõe Jesus, Maria e José como modelo para as famílias, na simplicidade da vida em Nazaré.",
        ],
        music: [
            { text: "Por ser festa, o Glória é cantado.", href: "/natal/gloria", link: "Ver cantos do Glória no Natal" },
            { text: "Valem cantos que falem de família, acolhida e vida em comunidade.", href: "/natal", link: "Ver cantos do Natal" },
        ],
    },
    {
        slug: "santa-maria-mae-de-deus",
        name: "Santa Maria, Mãe de Deus",
        description: "O que a Igreja celebra em 1º de janeiro, na solenidade de Santa Maria, Mãe de Deus, e como escolher os cantos.",
        when: "1º de janeiro, oitava do Natal.",
        about: [
            "A Igreja começa o ano honrando Maria como Mãe de Deus, título que afirma que Jesus é verdadeiramente Deus e verdadeiramente homem.",
            "É também o Dia Mundial da Paz, instituído pelo Papa Paulo VI.",
        ],
        music: [
            { text: "Por ser solenidade, o Glória é cantado.", href: "/natal/gloria", link: "Ver cantos do Glória no Natal" },
            { text: "Cantos marianos e cantos de paz e de gratidão pelo novo ano combinam com o dia.", href: "/marianas", link: "Ver cantos marianos" },
        ],
    },
];

export const celebrationPage = (slug: string) => CELEBRATIONS.find((c) => c.slug === slug);
