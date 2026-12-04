import type { SaintStory } from "./types";

export const xavier: SaintStory = {
    description:
        "A vida de São Francisco Xavier: do jovem estudante de Navarra à missão na Índia, na Malásia e no Japão, até a morte na ilha de Sancião, em 1552, quando esperava entrar na China.",
    lead:
        "Francisco Xavier saiu da Europa em 1540 e nunca mais voltou. Em pouco mais de dez anos, percorreu a Índia, as ilhas da Malásia e o Japão, escreveu cartas que mobilizaram a Europa e morreu perto da China, sem conseguir entrar. É considerado um dos maiores missionários da história da Igreja.",
    facts: [
        { label: "Nascimento", value: "7 de abril de 1506, no castelo de Xavier, em Navarra (Espanha)" },
        { label: "Morte", value: "3 de dezembro de 1552, na ilha de Sancião, perto da China" },
        { label: "Canonização", value: "12 de março de 1622, com Santo Inácio de Loyola" },
        { label: "Celebração", value: "3 de dezembro (memória)" },
        { label: "Ordem", value: "Companhia de Jesus (jesuítas)" },
        { label: "Padroeiro", value: "Das missões, desde 1927, com Santa Teresinha do Menino Jesus" },
    ],
    chapters: [
        {
            id: "navarra-paris",
            title: "De Navarra a Paris",
            years: "1506–1534",
            paragraphs: [
                "Francisco nasceu no castelo de Xavier, em Navarra, numa família nobre que perdeu influência quando o reino foi anexado por Castela. Em 1525, foi estudar em Paris, na universidade mais famosa da época, com o plano de seguir uma carreira brilhante.",
                "Em 1529, passou a dividir o quarto com um estudante mais velho, Inácio de Loyola. A tradição conta que Inácio lhe repetia a pergunta do Evangelho: “De que adianta ganhar o mundo inteiro e perder a própria vida?”. Aos poucos, o jovem professor se deixou conquistar.",
            ],
        },
        {
            id: "companheiros",
            title: "Os companheiros de Jesus",
            years: "1534–1540",
            paragraphs: [
                "Em 15 de agosto de 1534, na colina de Montmartre, em Paris, Francisco e outros seis companheiros fizeram votos de pobreza e castidade e prometeram ir a Jerusalém. Francisco fez os Exercícios Espirituais sob a orientação de Inácio.",
                "Ele foi ordenado padre em Veneza, em 24 de junho de 1537. Como a guerra impediu a viagem à Terra Santa, o grupo se pôs à disposição do Papa. Em 1540, Paulo III reconheceu a nova ordem, a Companhia de Jesus.",
            ],
        },
        {
            id: "india",
            title: "Rumo à Índia",
            years: "1540–1545",
            paragraphs: [
                "O rei de Portugal pediu missionários para as terras do Oriente, e Francisco foi escolhido. Em 15 de março de 1540, deixou Roma. Partiu de Lisboa em 1541, e a viagem de navio durou cerca de um ano. Chegou a Goa, capital do Estado Português da Índia, em 6 de maio de 1542.",
                "De 1542 a 1545, trabalhou entre os paravas, pescadores do sul da costa leste da Índia. Ensinava as orações e o catecismo por meio de intérpretes e visitava os doentes e os presos. Em 1544, batizou milhares de pessoas na costa oeste.",
            ],
        },
        {
            id: "malaca",
            title: "Malaca e as ilhas",
            years: "1545–1548",
            paragraphs: [
                "A partir do outono de 1545, Francisco levou a missão ao arquipélago malaio, passando por Malaca e pelas ilhas Molucas. Em Malaca, segundo os relatos, conheceu um japonês chamado Anjirō, que lhe falou de seu país.",
                "Em 1548, voltou à Índia e se dedicou ao Colégio da Santa Fé, em Goa, para formar quem continuasse a obra.",
            ],
        },
        {
            id: "japao",
            title: "O Japão",
            years: "1549–1551",
            paragraphs: [
                "Em 15 de agosto de 1549, Francisco desembarcou em Kagoshima, no Japão, com alguns companheiros. Foi o primeiro missionário cristão a chegar ao país. Aprendeu que os japoneses davam grande valor à cultura e ao saber, e que muitos olhavam para a China como fonte de sabedoria.",
                "Pregou em Kagoshima e em Yamaguchi, e tentou chegar a Quioto. No fim de 1551, decidiu voltar à Índia. Havia concluído que, para o cristianismo criar raízes no Japão, era preciso alcançar também a China.",
            ],
        },
        {
            id: "sanciao",
            title: "A última viagem",
            years: "1552",
            paragraphs: [
                "A China estava fechada aos estrangeiros. Francisco esperou na ilha de Sancião, perto da costa, por um modo de entrar. Adoeceu com febre e morreu em 3 de dezembro de 1552, aos 46 anos, sem pisar o continente.",
                "Seu corpo foi levado para Malaca e, em 1554, para Goa. Hoje repousa na Basílica do Bom Jesus, onde recebe peregrinos.",
            ],
        },
    ],
    timeline: [
        { when: "1506", text: "Nasce no castelo de Xavier, em Navarra." },
        { when: "1525", text: "Vai estudar em Paris." },
        { when: "1529", text: "Passa a dividir o quarto com Inácio de Loyola." },
        { when: "1534", text: "Faz votos com Inácio e outros cinco companheiros, em Montmartre." },
        { when: "1537", text: "É ordenado padre em Veneza." },
        { when: "1540", text: "A Companhia de Jesus é reconhecida; Francisco deixa Roma rumo à Índia." },
        { when: "1542", text: "Chega a Goa." },
        { when: "1545", text: "Começa a missão em Malaca e nas Molucas." },
        { when: "1549", text: "Desembarca em Kagoshima, no Japão." },
        { when: "1552", text: "Morre na ilha de Sancião, em 3 de dezembro." },
        { when: "1622", text: "É canonizado, junto com Santo Inácio." },
        { when: "1927", text: "É declarado padroeiro das missões." },
    ],
    legacy: [
        "Francisco escrevia longas cartas para Roma e para Portugal, pedindo mais missionários. Elas foram lidas e copiadas pela Europa e despertaram muitas vocações.",
        "Os números de batizados que se contavam nos relatos antigos eram enormes. Os historiadores atuais falam em cerca de 30 mil pessoas batizadas por ele, e não em um milhão, como diziam relatos do período barroco.",
        "Em 1549, o mesmo ano em que ele chegou ao Japão, os primeiros jesuítas chegaram ao Brasil. Entre eles estavam homens que viriam a marcar a história do país, como José de Anchieta, a partir de 1553.",
        "Em 1927, o Papa Pio XI o declarou, junto com Santa Teresinha do Menino Jesus, padroeiro de todas as missões.",
    ],
    music: [
        { text: "A memória de São Francisco Xavier cai no Advento. Como em qualquer dia do tempo, o Aleluia é cantado e o Glória fica de fora. Cantos de missão e de envio combinam bem com o dia, especialmente no canto final.", href: "/advento/final", link: "Ver cantos finais do Advento" },
        { text: "Para encontros do grupo missionário ou da pastoral, vale reunir hinos de louvor e de envio.", href: "/hinos", link: "Ver hinos" },
    ],
    sources: [
        { title: "Encyclopaedia Britannica: Saint Francis Xavier", url: "https://www.britannica.com/biography/Saint-Francis-Xavier" },
        { title: "Vatican News: São Francisco Xavier", url: "https://www.vaticannews.va/en/saints/12/03/st--francis--saverio--jesuit---apostle-of-the-indies--patron-of-.print.html" },
        { title: "Cartas e escritos de São Francisco Xavier (século XVI)" },
    ],
    updated: "2026-12-03",
};
