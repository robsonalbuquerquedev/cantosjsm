import type { SaintStory } from "./types";

export const cecilia: SaintStory = {
    description:
        "Quem foi Santa Cecília, padroeira dos músicos: o que a história confirma, o que é lenda, como ela virou símbolo da música sacra e o que isso ensina a quem canta na Missa.",
    lead:
        "Cecília é a santa dos músicos, mas quase nada de certo se sabe sobre a vida dela. A fé em Cecília é antiga e firme; a história que se conta, com casamento, anjo e martírio, vem de um relato escrito muito tempo depois. Esta página separa as duas coisas, porque a história de como ela se tornou padroeira dos músicos também é interessante.",
    facts: [
        { label: "Época", value: "Roma, entre os séculos II e III (a data exata é incerta)" },
        { label: "Condição", value: "Virgem e mártir" },
        { label: "Celebração", value: "22 de novembro (memória)" },
        { label: "Sepultura", value: "Catacumba de São Calisto; depois, a basílica de Santa Cecília no Trastevere, em Roma" },
        { label: "Padroeira", value: "Dos músicos, dos cantores e da música sacra" },
        { label: "Certeza histórica", value: "Existiu e é venerada desde a Antiguidade; a biografia é lendária" },
    ],
    chapters: [
        {
            id: "o-que-se-sabe",
            title: "O que se sabe e o que se conta",
            paragraphs: [
                "Os historiadores concordam em pouca coisa: houve em Roma uma mulher cristã chamada Cecília, morta por causa da fé provavelmente nos séculos II ou III, e a Igreja de Roma a venerou desde muito cedo. Existe uma basílica com o nome dela no bairro do Trastevere, cuja origem é anterior ao ano 313, e a festa dela já era celebrada por volta do ano 545.",
                "Tudo o que vai além disso vem da Paixão de Santa Cecília, um relato que a maioria dos estudiosos data de cerca do século V, bem depois dos fatos, e que mistura tradição e imaginação. Mais tarde, a Legenda Áurea, coletânea de vidas de santos do século XIII, a popularizou. Por isso, nas próximas seções, cada trecho que vem desse relato está marcado como “segundo a tradição”.",
            ],
        },
        {
            id: "casamento",
            title: "O casamento e a conversão de Valeriano",
            paragraphs: [
                "Segundo a tradição, Cecília era uma jovem romana de família nobre que se consagrara a Deus. Seus pais a casaram com um jovem pagão chamado Valeriano.",
                "Na noite de núpcias, ela lhe contou do voto de virgindade e disse que um anjo a guardava. Valeriano pediu para vê-lo. Cecília o mandou procurar o Papa Urbano, que o batizou. Depois, o irmão dele, Tibúrcio, também se converteu.",
                "É neste relato que aparece a frase que mudaria a história de Cecília: durante a festa de casamento, enquanto os instrumentos tocavam, ela “cantava no seu coração ao Senhor”.",
            ],
        },
        {
            id: "martirio",
            title: "O martírio",
            paragraphs: [
                "Ainda segundo a tradição, Valeriano e Tibúrcio foram presos e mortos por se recusarem a oferecer sacrifícios aos deuses, junto com Máximo, o soldado que os vigiava e que também se converteu.",
                "Cecília foi levada ao prefeito da cidade. A narrativa diz que tentaram sufocá-la numa sala superaquecida, mas ela saiu ilesa. Mandaram então decapitá-la, e o carrasco, depois de três golpes, não conseguiu cortar a cabeça. Ela teria vivido mais três dias, distribuindo seus bens aos pobres e confortando os cristãos.",
            ],
        },
        {
            id: "sepultura",
            title: "A sepultura e as relíquias",
            paragraphs: [
                "A tradição conta que o Papa Urbano sepultou Cecília na catacumba de São Calisto, em Roma, perto da cripta dos papas. Por volta do ano 821, o Papa Pascoal I mandou transferir as relíquias para a cripta da basílica de Santa Cecília, no Trastevere.",
                "Por volta de 1599, durante obras na basílica, foi encontrado um sarcófago com um corpo bem conservado. O escultor Stefano Maderno retratou a santa deitada, como ela teria sido encontrada, numa escultura de mármore que ainda hoje está na igreja. Os dedos erguidos da santa são um gesto de profissão de fé.",
            ],
        },
        {
            id: "padroeira",
            title: "Como Cecília virou padroeira dos músicos",
            paragraphs: [
                "A ligação de Cecília com a música é bem mais recente que ela. O ponto de partida é uma frase latina da antiga liturgia da festa, a mesma do relato do casamento: “Cantantibus organis, Caecilia Domino decantabat”. O sentido original é “enquanto os instrumentos tocavam, Cecília cantava ao Senhor em seu coração”.",
                "Os instrumentos eram os dos músicos contratados para a festa, e Cecília, segundo o texto, cantava em silêncio. Mas a frase foi lida de outro modo, como se ela mesma tocasse o órgão. A partir dos séculos XIV e XV, os artistas passaram a pintá-la com um órgão ou outro instrumento.",
                "Em 1584, foi fundada em Roma uma academia de música que a escolheu como padroeira, e a devoção se espalhou entre músicos e cantores da Igreja. Pintores como Rafael, em O Êxtase de Santa Cecília, ajudaram a fixar a imagem da santa rodeada de instrumentos.",
            ],
        },
        {
            id: "na-musica",
            title: "Cecília na música",
            paragraphs: [
                "O nome de Cecília atravessou a história da música. O compositor inglês Henry Purcell escreveu uma ode para a festa de Santa Cecília em 1683, e Georg Friedrich Händel compôs outra em 1739. Charles Gounod escreveu uma Missa solene de Santa Cecília em 1855, e Benjamin Britten, em 1942, o Hino a Santa Cecília, com texto do poeta W. H. Auden.",
                "No século XIX, o movimento cecilianista, que reuniu músicos da Igreja que queriam renovar a música sagrada, ganhou o nome dela. Em muitos países, o Dia de Santa Cecília ainda é a data em que corais, bandas e ministérios de música se reúnem para celebrar.",
            ],
        },
    ],
    timeline: [
        { when: "séc. II–III", text: "Cecília vive em Roma e morre por causa da fé." },
        { when: "séc. V", text: "A Paixão de Santa Cecília, que reúne as tradições da lenda, é provavelmente escrita nesta época." },
        { when: "c. 545", text: "A festa de Santa Cecília já é celebrada em Roma." },
        { when: "c. 821", text: "O Papa Pascoal I leva as relíquias para a basílica do Trastevere." },
        { when: "séc. XIII", text: "A Legenda Áurea difunde a história em toda a Europa." },
        { when: "séc. XIV–XV", text: "Artistas passam a pintá-la com um órgão." },
        { when: "1584", text: "A academia de música de Roma a adota como padroeira." },
        { when: "c. 1599", text: "Descoberta do sarcófago e escultura de Maderno." },
        { when: "1683", text: "Purcell compõe uma ode para a festa de Santa Cecília." },
        { when: "1855", text: "Gounod compõe a Missa solene de Santa Cecília." },
    ],
    legacy: [
        "Cecília é padroeira dos músicos, cantores, compositores e da música sacra, e sua memória é celebrada em 22 de novembro.",
        "A basílica de Santa Cecília no Trastevere, em Roma, é um local de peregrinação que guarda a escultura de Maderno.",
        "Seu nome inspirou academias, corais e movimentos de renovação da música da Igreja, como o cecilianismo do século XIX.",
        "Para quem canta na Missa, a imagem do canto “no coração” lembra que a música serve à oração da assembleia e não ao brilho de quem canta.",
    ],
    music: [
        { text: "A frase do relato lembra o que São Paulo pede em Efésios 5,19: cantar e louvar ao Senhor de todo o coração. É uma boa ideia para reuniões do seu ministério de música.", href: "/guia-liturgico", link: "Ver o guia litúrgico" },
        { text: "Em 22 de novembro, que cai no Tempo Comum, valem cantos de louvor e de entrega. Quando a data cai num domingo do Tempo Comum, o domingo prevalece sobre a memória.", href: "/tempo-comum", link: "Ver cantos do Tempo Comum" },
        { text: "Para o encontro anual dos músicos da sua comunidade, procure hinos de louvor.", href: "/hinos", link: "Ver hinos" },
    ],
    sources: [
        { title: "Vatican News: Santa Cecília, virgem e mártir, no cemitério de Calisto", url: "https://www.vaticannews.va/es/santos/11/22/s--cecilia--virgen-y-martir--en-el-cementerio-de-calixto.print.html" },
        { title: "Aleteia: Por que Santa Cecília é a padroeira dos músicos", url: "https://aleteia.org/2019/11/22/why-is-st-cecilia-the-patron-saint-of-musicians/" },
        { title: "Paixão de Santa Cecília (relato latino, c. século V); Jacopo de Varazze, Legenda Áurea (século XIII)" },
        { title: "John A. Rice, Saint Cecilia in the Renaissance: The Emergence of a Musical Icon" },
    ],
    updated: "2026-12-02",
};
