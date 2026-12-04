import type { SaintStory } from "./types";

export const estevao: SaintStory = {
    description:
        "A história de Santo Estêvão, o primeiro mártir cristão, segundo os Atos dos Apóstolos: a escolha dos sete, o discurso diante do Sinédrio, o apedrejamento e o encontro com Saulo.",
    lead:
        "Estêvão é o primeiro cristão que a Igreja lembra por ter dado a vida por Jesus. A história dele está nos capítulos 6 e 7 dos Atos dos Apóstolos, e por isso é muito mais segura do que a de outros mártires antigos. Foi morto em Jerusalém, e uma das pessoas presentes seria, mais tarde, o apóstolo Paulo.",
    facts: [
        { label: "Época", value: "Jerusalém, por volta dos anos 30 d.C." },
        { label: "Condição", value: "Diácono e primeiro mártir" },
        { label: "Celebração", value: "26 de dezembro (festa)" },
        { label: "Nome", value: "Do grego Stéphanos, “coroa”" },
        { label: "Padroeiro", value: "Dos diáconos" },
        { label: "Fonte principal", value: "Atos dos Apóstolos 6–8" },
    ],
    chapters: [
        {
            id: "os-sete",
            title: "Um dos sete",
            paragraphs: [
                "Nos primeiros anos da Igreja, em Jerusalém, os cristãos de língua grega reclamaram que as viúvas deles eram esquecidas na distribuição diária de alimentos. Os apóstolos reuniram a comunidade e propuseram escolher sete homens de boa fama, cheios de Espírito Santo e de sabedoria, para cuidar do serviço aos pobres.",
                "O primeiro nome da lista é o de Estêvão, descrito como um homem cheio de fé e do Espírito Santo. Os apóstolos rezaram e impuseram as mãos sobre eles. A tradição os considera os primeiros diáconos.",
            ],
        },
        {
            id: "sinedrio",
            title: "Diante do Sinédrio",
            paragraphs: [
                "Estêvão não ficou só no serviço: pregava e discutia nas sinagogas dos judeus de língua grega. Seus adversários não conseguiram vencê-lo no debate e arranjaram falsas testemunhas, que o acusaram de falar contra Moisés, contra Deus e contra o Templo.",
                "Levado diante do Sinédrio, o conselho dos judeus, Estêvão fez um longo discurso. Recordou a história de Israel, de Abraão a Salomão, e mostrou que o povo, muitas vezes, resistiu aos enviados de Deus. Terminou acusando seus ouvintes de terem traído e matado o Justo, Jesus. O relato diz que o rosto dele parecia o de um anjo.",
            ],
        },
        {
            id: "pedrada",
            title: "A visão e o apedrejamento",
            paragraphs: [
                "Cheio do Espírito Santo, Estêvão olhou para o céu e disse que via a glória de Deus e Jesus de pé à direita do Pai. A multidão tapou os ouvidos, gritou e o arrastou para fora da cidade.",
                "Ali foi apedrejado. Enquanto morria, rezou como Jesus tinha rezado na cruz: pediu ao Senhor Jesus que recebesse o seu espírito e, de joelhos, que não atribuísse àquelas pessoas o pecado cometido. O texto diz que ele “adormeceu”. Homens piedosos o sepultaram e fizeram grande luto.",
            ],
        },
        {
            id: "saulo",
            title: "Saulo",
            paragraphs: [
                "As testemunhas deixaram seus mantos aos pés de um jovem chamado Saulo, que aprovava a morte de Estêvão. Naquele dia começou uma grande perseguição à Igreja de Jerusalém, e muitos cristãos se dispersaram.",
                "Saulo, mais tarde, encontraria o Cristo ressuscitado no caminho de Damasco e se tornaria o apóstolo Paulo. A tradição vê na oração de Estêvão pelos que o matavam uma semente dessa conversão.",
            ],
        },
        {
            id: "reliquias",
            title: "As relíquias",
            years: "415–460",
            paragraphs: [
                "O lugar do túmulo se perdeu por séculos. Em 415, um padre chamado Luciano, segundo os relatos, soube por revelação onde estava o corpo. As relíquias foram levadas para o monte Sião e, em 460, para uma basílica construída pela imperatriz Eudóxia, fora da Porta de Damasco, em Jerusalém.",
            ],
        },
    ],
    timeline: [
        { when: "anos 30", text: "A comunidade de Jerusalém escolhe os sete, entre eles Estêvão." },
        { when: "anos 30", text: "Estêvão é levado ao Sinédrio, faz seu discurso e é apedrejado." },
        { when: "415", text: "É descoberto o lugar das relíquias, segundo os relatos." },
        { when: "460", text: "As relíquias vão para a basílica de Eudóxia, em Jerusalém." },
    ],
    legacy: [
        "A Igreja o lembra como o primeiro mártir. A palavra “mártir” vem do grego e quer dizer “testemunha”, e Estêvão deu testemunho de Jesus até a morte.",
        "Ele é padroeiro dos diáconos, que continuam o serviço aos pobres para o qual os sete foram escolhidos.",
        "O encontro com Saulo liga a história de Estêvão à do apóstolo Paulo, lembrado junto com Pedro em 29 de junho.",
        "A liturgia o celebra em 26 de dezembro, no dia seguinte ao Natal. Costuma-se explicar que, depois de celebrar o nascimento de Cristo, a Igreja recorda quem foi o primeiro a dar a vida por ele.",
    ],
    music: [
        { text: "A festa de Santo Estêvão é celebrada dentro do Tempo do Natal. Por ser festa, o Glória é cantado. Cantos de louvor e de testemunho combinam com o dia.", href: "/natal/gloria", link: "Ver cantos do Glória no Natal" },
        { text: "Um canto de Natal inglês bem conhecido, “Good King Wenceslas”, começa justamente na festa de Santo Estêvão.", href: "/natal", link: "Ver cantos do Natal" },
        { text: "A conversão de Paulo, que presenciou a morte de Estêvão, é lembrada na solenidade de São Pedro e São Paulo.", href: "/celebracoes/sao-pedro-e-sao-paulo", link: "Ver São Pedro e São Paulo" },
    ],
    sources: [
        { title: "Catholic Encyclopedia: St. Stephen", url: "https://www.newadvent.org/cathen/14286b.htm" },
        { title: "Atos dos Apóstolos, capítulos 6 a 8" },
    ],
    updated: "2026-12-03",
};
