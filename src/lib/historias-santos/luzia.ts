import type { SaintStory } from "./types";

export const luzia: SaintStory = {
    description:
        "Quem foi Santa Luzia, mártir de Siracusa: o que a história confirma, a lenda, a ligação com a luz e os olhos, a procissão de Lúcia na Suécia e o lugar dela na Missa.",
    lead:
        "Santa Luzia é uma das mártires mais veneradas da Igreja, e o nome dela está na Oração Eucarística I, a do Cânon Romano. Mas, como acontece com outras santas dos primeiros séculos, o que se sabe com certeza é pouco, e a história que se conta é, em grande parte, lenda. Esta página mostra as duas coisas.",
    facts: [
        { label: "Época", value: "Siracusa, na Sicília; morreu por volta do ano 304" },
        { label: "Condição", value: "Virgem e mártir" },
        { label: "Celebração", value: "13 de dezembro (memória)" },
        { label: "Nome", value: "Vem do latim lux, “luz”" },
        { label: "Padroeira", value: "De Siracusa e dos que sofrem dos olhos" },
        { label: "Certeza histórica", value: "Existiu e morreu como mártir; a biografia é lendária" },
    ],
    chapters: [
        {
            id: "o-que-se-sabe",
            title: "O que se sabe e o que se conta",
            paragraphs: [
                "Luzia foi martirizada em Siracusa, na Sicília, provavelmente em 304, nos últimos anos da perseguição do imperador Diocleciano. A prova mais antiga do culto é uma inscrição achada em Siracusa, de cerca do ano 400. O nome dela também aparece nos antigos livros litúrgicos de Roma.",
                "Ela é uma das mulheres mártires citadas na Oração Eucarística I, junto com Santa Ágata, Santa Inês e Santa Cecília. A história de vida vem dos “Atos de Santa Luzia”, escritos bem depois dos fatos. Por isso, o que segue é “segundo a tradição”.",
            ],
        },
        {
            id: "lenda",
            title: "A lenda",
            paragraphs: [
                "Segundo a tradição, Luzia era de família rica e havia prometido a Deus viver virgem. Ela distribuiu aos pobres os bens que seriam seu dote. Um pretendente rejeitado a denunciou como cristã.",
                "O relato diz que tentaram levá-la a uma casa de prostituição, mas ela ficou imóvel, como se estivesse presa ao chão. Tentaram queimá-la, e o fogo não a atingiu. Por fim, foi morta por uma espada no pescoço.",
            ],
        },
        {
            id: "luz-olhos",
            title: "A luz e os olhos",
            paragraphs: [
                "O nome Luzia lembra a palavra “luz”, e isso moldou a devoção. Com o tempo, passou-se a invocá-la por quem sofre dos olhos, e os artistas começaram a pintá-la segurando um prato com dois olhos. Essa imagem não vem dos relatos mais antigos, e sim de uma tradição que surgiu mais tarde, ligada ao nome dela.",
                "Segundo a tradição, as relíquias foram levadas de Siracusa para Constantinopla e, em 1204, para Veneza, onde estão hoje. Em Siracusa, ela continua sendo a padroeira da cidade.",
            ],
        },
        {
            id: "suecia",
            title: "Lúcia na Suécia",
            paragraphs: [
                "Na Suécia, o dia 13 de dezembro marca o começo do tempo do Natal. Tradicionalmente, a filha mais velha da família se veste com um manto branco e uma coroa de ramos com velas acesas e leva café e pães aos pais. A festa se espalhou pelos países nórdicos.",
                "Na literatura, Luzia aparece na Divina Comédia, de Dante, como uma das mulheres que intercedem para salvar o poeta.",
            ],
        },
    ],
    timeline: [
        { when: "c. 304", text: "Luzia é martirizada em Siracusa, na perseguição de Diocleciano." },
        { when: "c. 400", text: "Uma inscrição em Siracusa é a prova mais antiga do culto." },
        { when: "Séculos depois", text: "Os “Atos de Santa Luzia” registram a lenda." },
        { when: "1204", text: "Segundo a tradição, as relíquias chegam a Veneza." },
        { when: "séc. XIV", text: "Dante a cita na Divina Comédia." },
    ],
    legacy: [
        "O nome de Luzia continua na Oração Eucarística I, rezada até hoje na Missa.",
        "Ela é padroeira de Siracusa e invocada pelos que têm problemas de visão. Também é lembrada como imagem de Cristo, luz do mundo.",
        "Na Suécia e nos países vizinhos, a procissão de Lúcia abre o tempo de Natal com velas e canto.",
    ],
    music: [
        { text: "A memória de Santa Luzia cai no Advento, o tempo da luz que vai chegando. Quando 13 de dezembro cai num domingo do Advento, como em 2026, o domingo prevalece sobre a memória, e é o Domingo Gaudete.", href: "/celebracoes/gaudete", link: "Entender o Domingo Gaudete" },
        { text: "Cantos de Cristo luz do mundo combinam com o dia e com o tempo.", href: "/advento/entrada", link: "Ver cantos de entrada do Advento" },
        { text: "Santa Cecília, padroeira dos músicos, está na mesma lista de mártires do Cânon Romano.", href: "/formacao-liturgica/historias-dos-santos/cecilia", link: "Conhecer Santa Cecília" },
    ],
    sources: [
        { title: "Encyclopaedia Britannica: Saint Lucy", url: "https://www.britannica.com/biography/Saint-Lucy" },
        { title: "Catholic Encyclopedia: St. Lucy", url: "https://www.newadvent.org/cathen/09414a.htm" },
        { title: "Atos de Santa Luzia (relato antigo); Dante Alighieri, Inferno, canto II" },
    ],
    updated: "2026-12-03",
};
