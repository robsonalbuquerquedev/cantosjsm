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
    {
        slug: "domingo-de-pascoa",
        name: "Domingo de Páscoa",
        description: "O que a Igreja celebra no Domingo de Páscoa, como se calcula a data e o que muda nos cantos da Missa, com o retorno do Aleluia.",
        when: "Primeiro domingo depois da primeira lua cheia da primavera do hemisfério norte, entre 22 de março e 25 de abril.",
        about: [
            "A Páscoa celebra a Ressurreição de Jesus, centro da fé cristã e de todo o ano litúrgico. Ela conclui o Tríduo Pascal e inaugura o Tempo Pascal, que dura cinquenta dias, até Pentecostes.",
            "É a maior de todas as solenidades.",
        ],
        music: [
            { text: "O Glória é cantado, e o Aleluia, ausente na Quaresma, volta a ressoar.", href: "/pascoa/aclamacao", link: "Ver aclamações da Páscoa" },
            { text: "No Domingo de Páscoa, a sequência pascal é cantada antes do Aleluia." },
            { text: "Cantos de entrada fortes e jubilosos de ressurreição abrem a celebração.", href: "/pascoa/entrada", link: "Ver cantos de entrada da Páscoa" },
        ],
    },
    {
        slug: "ascensao-do-senhor",
        name: "Ascensão do Senhor",
        description: "O que é a Ascensão do Senhor, quando é celebrada no Brasil e como escolher os cantos desta solenidade do Tempo Pascal.",
        when: "Quarenta dias depois da Páscoa, numa quinta-feira. No Brasil, é celebrada no domingo seguinte, o 7º da Páscoa.",
        about: [
            "A Ascensão recorda que Jesus, depois de ressuscitado, subiu ao Céu diante dos apóstolos e prometeu o Espírito Santo. Os apóstolos são enviados em missão.",
            "Cristo glorificado abre aos seres humanos o caminho para junto do Pai.",
        ],
        music: [
            { text: "Por ser solenidade, o Glória é cantado.", href: "/pascoa/gloria", link: "Ver cantos do Glória na Páscoa" },
            { text: "Cantos de glória, de louvor ao Cristo vitorioso e de envio missionário combinam com o dia.", href: "/pascoa", link: "Ver cantos da Páscoa" },
        ],
    },
    {
        slug: "pentecostes",
        name: "Pentecostes",
        description: "O que se celebra em Pentecostes, quando acontece e como cantar nesta solenidade que encerra o Tempo Pascal.",
        when: "Cinquenta dias depois da Páscoa, sempre num domingo.",
        about: [
            "Pentecostes celebra a vinda do Espírito Santo sobre Maria e os apóstolos, como narram os Atos dos Apóstolos. É considerado o início da missão da Igreja.",
            "Encerra o Tempo Pascal. A cor é o vermelho, que lembra o fogo do Espírito.",
        ],
        music: [
            { text: "Por ser solenidade, o Glória é cantado." },
            { text: "Neste dia, a sequência “Veni, Sancte Spiritus” é cantada antes da aclamação ao Evangelho." },
            { text: "Cantos ao Espírito Santo, de invocação e de envio, são o centro do repertório.", href: "/espirito-santo", link: "Ver cantos ao Espírito Santo" },
        ],
    },
    {
        slug: "santissima-trindade",
        name: "Santíssima Trindade",
        description: "O que a Igreja celebra na solenidade da Santíssima Trindade, quando acontece e como escolher os cantos.",
        when: "Domingo depois de Pentecostes.",
        about: [
            "A Igreja celebra o mistério de um só Deus em três Pessoas: Pai, Filho e Espírito Santo. É a celebração do Deus que a fé cristã professa.",
            "Com ela, retoma-se o Tempo Comum depois do Tempo Pascal.",
        ],
        music: [
            { text: "Por ser solenidade, o Glória é cantado." },
            { text: "Cantos de louvor ao Pai, ao Filho e ao Espírito Santo, e o próprio Glória, dizem bem o mistério celebrado.", href: "/tempo-comum", link: "Ver cantos do Tempo Comum" },
        ],
    },
    {
        slug: "corpus-christi",
        name: "Corpus Christi",
        description: "O que é Corpus Christi, quando é celebrado e como escolher os cantos desta solenidade em honra à Eucaristia.",
        when: "Sessenta dias depois da Páscoa, numa quinta-feira, depois da Santíssima Trindade.",
        about: [
            "Corpus Christi celebra a presença real de Cristo na Eucaristia. Em muitos lugares, a Missa é seguida de procissão com o Santíssimo Sacramento.",
            "O dia convida a rezar e a agradecer pelo dom do corpo e do sangue do Senhor.",
        ],
        music: [
            { text: "Por ser solenidade, o Glória é cantado." },
            { text: "Cantos de adoração e de comunhão eucarística ocupam o primeiro plano.", href: "/adoracao", link: "Ver cantos de adoração" },
            { text: "Para a procissão, escolha cantos simples que a assembleia consiga cantar caminhando." },
        ],
    },
    {
        slug: "natividade-de-sao-joao-batista",
        name: "Natividade de São João Batista",
        description: "O que se celebra na Natividade de São João Batista, quando é celebrada e como escolher os cantos desta solenidade.",
        when: "24 de junho, seis meses antes do Natal.",
        about: [
            "Além de Maria, João Batista é o único santo cujo nascimento a liturgia celebra. Ele é o precursor, que preparou o caminho para Jesus.",
            "A data lembra que, segundo o Evangelho de Lucas, João nasceu seis meses antes de Jesus.",
        ],
        music: [
            { text: "Por ser solenidade, o Glória é cantado." },
            { text: "Valem cantos que falem de preparar o caminho do Senhor e de anunciar Cristo.", href: "/tempo-comum", link: "Ver cantos do Tempo Comum" },
        ],
    },
    {
        slug: "sao-pedro-e-sao-paulo",
        name: "São Pedro e São Paulo",
        description: "O que se celebra na solenidade de São Pedro e São Paulo, quando acontece no Brasil e como escolher os cantos.",
        when: "29 de junho. No Brasil, quando não cai em domingo, é celebrada no domingo entre 28 de junho e 4 de julho.",
        about: [
            "A Igreja celebra os dois apóstolos que são colunas da fé: Pedro, escolhido por Jesus para confirmar os irmãos, e Paulo, apóstolo dos povos. A cor é o vermelho, dos mártires.",
            "Ambos deram a vida por Cristo em Roma.",
        ],
        music: [
            { text: "Por ser solenidade, o Glória é cantado." },
            { text: "Cantos sobre a fé da Igreja, a missão e o martírio combinam com o dia.", href: "/tempo-comum", link: "Ver cantos do Tempo Comum" },
        ],
    },
    {
        slug: "assuncao-de-nossa-senhora",
        name: "Assunção de Nossa Senhora",
        description: "O que se celebra na Assunção de Nossa Senhora, quando acontece no Brasil e como escolher os cantos desta solenidade mariana.",
        when: "15 de agosto. No Brasil, é celebrada no domingo, a partir do dia 15.",
        about: [
            "A Igreja crê que Maria, ao fim da vida, foi elevada ao Céu em corpo e alma. O dogma foi proclamado pelo Papa Pio XII em 1950.",
            "Maria é sinal da esperança do que Deus reserva a todos os fiéis.",
        ],
        music: [
            { text: "Por ser solenidade, o Glória é cantado." },
            { text: "Cantos marianos de louvor e de esperança servem à entrada e à comunhão.", href: "/marianas", link: "Ver cantos marianos" },
        ],
    },
    {
        slug: "nossa-senhora-aparecida",
        name: "Nossa Senhora Aparecida",
        description: "Quem é Nossa Senhora Aparecida, padroeira do Brasil, quando é celebrada e como escolher os cantos da sua solenidade.",
        when: "12 de outubro.",
        about: [
            "Nossa Senhora Aparecida é a padroeira do Brasil. A tradição conta que a imagem foi encontrada por pescadores no rio Paraíba do Sul, em 1717. O santuário nacional fica em Aparecida (SP).",
            "No Brasil, a celebração tem grau de solenidade.",
        ],
        music: [
            { text: "Por ser solenidade, o Glória é cantado." },
            { text: "Cantos marianos, de louvor e de confiança, são o repertório natural do dia.", href: "/marianas", link: "Ver cantos marianos" },
        ],
    },
    {
        slug: "todos-os-santos",
        name: "Todos os Santos",
        description: "O que se celebra na solenidade de Todos os Santos, quando acontece e como escolher os cantos da Missa.",
        when: "1º de novembro. No Brasil, o calendário pode transferi-la para o domingo seguinte.",
        about: [
            "A Igreja louva todos os santos, conhecidos ou anônimos, que já alcançaram a plenitude de Deus. É um convite a lembrar que todos são chamados à santidade.",
            "No dia seguinte, a Igreja reza pelos fiéis defuntos.",
        ],
        music: [
            { text: "Por ser solenidade, o Glória é cantado." },
            { text: "A ladainha de todos os santos e cantos de louvor e de esperança combinam com a celebração.", href: "/tempo-comum", link: "Ver cantos do Tempo Comum" },
        ],
    },
    {
        slug: "cristo-rei-do-universo",
        name: "Cristo Rei do Universo",
        description: "O que é a solenidade de Cristo Rei do Universo, quando acontece e como escolher os cantos que encerram o ano litúrgico.",
        when: "Último domingo do Tempo Comum, o 34º, antes do Advento.",
        about: [
            "A Igreja proclama Cristo como Rei de todo o universo, um rei que serve e dá a vida. A celebração encerra o ano litúrgico.",
            "No domingo seguinte, começa o Advento e um novo ano litúrgico.",
        ],
        music: [
            { text: "Por ser solenidade, o Glória é cantado." },
            { text: "Cantos de aclamação e de realeza de Cristo, com o tom de entrega e de serviço, combinam com o dia.", href: "/tempo-comum", link: "Ver cantos do Tempo Comum" },
        ],
    },
    {
        slug: "sao-jose",
        name: "São José, Esposo de Maria",
        description: "Quem é São José, quando é celebrada a sua solenidade e como escolher os cantos desta celebração na Quaresma.",
        when: "19 de março. Quando cai em domingo da Quaresma, passa para a segunda-feira. Se cair na Semana Santa, é antecipada para o sábado anterior.",
        about: [
            "José é o esposo de Maria e pai adotivo de Jesus, homem justo que acolheu o plano de Deus. Em 1870, o Papa Pio IX o declarou padroeiro da Igreja universal.",
            "A solenidade cai em plena Quaresma e é uma pausa de alegria no tempo.",
        ],
        music: [
            { text: "Mesmo na Quaresma, o Glória é cantado nas solenidades.", href: "/quaresma/gloria", link: "Ver cantos do Glória na Quaresma" },
            { text: "Escolha cantos simples, que falem de silêncio, confiança e serviço.", href: "/quaresma", link: "Ver cantos da Quaresma" },
        ],
    },
    {
        slug: "anunciacao-do-senhor",
        name: "Anunciação do Senhor",
        description: "O que é a Anunciação do Senhor, quando é celebrada e como escolher os cantos desta solenidade que cai na Quaresma.",
        when: "25 de março, nove meses antes do Natal. Se cair em domingo da Quaresma, passa para a segunda-feira; na Semana Santa ou na oitava da Páscoa, vai para a segunda-feira depois da oitava.",
        about: [
            "O anjo Gabriel anuncia a Maria que ela será a Mãe do Salvador, e ela responde “sim”. Celebra-se aqui a Encarnação do Filho de Deus.",
            "É uma solenidade mariana e cristológica ao mesmo tempo.",
        ],
        music: [
            { text: "Mesmo na Quaresma, o Glória é cantado nas solenidades.", href: "/quaresma/gloria", link: "Ver cantos do Glória na Quaresma" },
            { text: "Cantos marianos que falem do sim de Maria combinam com o dia.", href: "/marianas", link: "Ver cantos marianos" },
        ],
    },
    {
        slug: "sagrado-coracao-de-jesus",
        name: "Sagrado Coração de Jesus",
        description: "O que se celebra na solenidade do Sagrado Coração de Jesus, quando acontece e como escolher os cantos.",
        when: "Sexta-feira, 68 dias depois da Páscoa, depois de Corpus Christi.",
        about: [
            "A solenidade honra o amor de Cristo por toda a humanidade, simbolizado em seu coração. É também o dia de oração pela santificação dos sacerdotes.",
            "Vem logo depois de Corpus Christi.",
        ],
        music: [
            { text: "Por ser solenidade, o Glória é cantado." },
            { text: "Cantos de adoração, de gratidão e de confiança no amor de Cristo combinam com o dia.", href: "/adoracao", link: "Ver cantos de adoração" },
        ],
    },
];

export const celebrationPage = (slug: string) => CELEBRATIONS.find((c) => c.slug === slug);
