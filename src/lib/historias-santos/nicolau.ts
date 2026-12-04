import type { SaintStory } from "./types";

export const nicolau: SaintStory = {
    description:
        "Quem foi São Nicolau, bispo de Mira: o que a história confirma, as lendas das três moças e das crianças, as relíquias em Bari e como ele deu origem ao Papai Noel.",
    lead:
        "São Nicolau é um dos santos mais queridos do mundo, mas quase nada se sabe com certeza sobre a vida dele. O que chegou até nós é, em grande parte, lenda, contada e recontada há mais de mil anos. Esta página separa uma coisa da outra e mostra como um bispo do século IV deu origem à tradição do Papai Noel.",
    facts: [
        { label: "Época", value: "Século IV, na região de Mira, na atual Turquia" },
        { label: "Condição", value: "Bispo" },
        { label: "Celebração", value: "6 de dezembro (memória facultativa); no Oriente, 19 de dezembro" },
        { label: "Relíquias", value: "Na basílica de São Nicolau, em Bari, na Itália, desde 1087" },
        { label: "Padroeiro", value: "Das crianças, dos marinheiros, da Rússia e da Grécia" },
        { label: "Certeza histórica", value: "Foi bispo de Mira; o resto vem da tradição" },
    ],
    chapters: [
        {
            id: "o-que-se-sabe",
            title: "O que se sabe e o que se conta",
            paragraphs: [
                "Nenhum documento da época confirma a vida de Nicolau. O que os historiadores consideram provável é que ele foi bispo de Mira, na região da Lícia, no século IV. Pode ter sido preso, e talvez torturado, na perseguição do imperador Diocleciano, e libertado com Constantino.",
                "Também se diz que participou do Concílio de Niceia, em 325, mas o nome dele não consta nas listas. A história de que ele teria dado uma bofetada em Ário, o adversário do concílio, é só uma lenda. Já o culto é bem antigo: no século VI, o túmulo dele em Mira era conhecido e visitado.",
                "Segundo a tradição, Nicolau nasceu em Patara, e quando jovem viajou à Palestina e ao Egito. Daqui em diante, tudo o que se conta é “segundo a tradição”.",
            ],
        },
        {
            id: "tres-mocas",
            title: "As três moças",
            paragraphs: [
                "Segundo a tradição, um homem pobre de Mira tinha três filhas e não podia pagar o dote de nenhuma. Sem dote, elas corriam o risco de acabar em situação de miséria e de abuso.",
                "Nicolau soube e, em segredo, lançou bolsas de ouro na casa da família, uma por noite, para que as moças pudessem se casar. O pai descobriu quem era o benfeitor, e a história passou a ser contada como exemplo de caridade sem alarde.",
            ],
        },
        {
            id: "criancas-marinheiros",
            title: "As crianças e os marinheiros",
            paragraphs: [
                "Outra lenda diz que um açougueiro matou três meninos e escondeu seus corpos em salmoura. Nicolau, ao chegar, os teria devolvido à vida. É uma das razões pelas quais ele é lembrado como protetor das crianças.",
                "Por causa de relatos de tempestades acalmadas, ele também se tornou padroeiro dos marinheiros, e muitas igrejas portuárias da Europa levam o nome dele.",
            ],
        },
        {
            id: "bari",
            title: "As relíquias em Bari",
            years: "1087",
            paragraphs: [
                "Em 1087, marinheiros italianos, segundo os relatos, levaram as relíquias de Nicolau de Mira para Bari, no sul da Itália. Lá foi construída a basílica de São Nicolau, que ainda hoje recebe peregrinos católicos e ortodoxos.",
            ],
        },
        {
            id: "papai-noel",
            title: "De São Nicolau ao Papai Noel",
            paragraphs: [
                "Em muitos países, as crianças recebem presentes em 6 de dezembro, em memória da generosidade do santo. Na Holanda, ele ficou conhecido como Sinterklaas. Colonos holandeses levaram a tradição para a Nova Amsterdã, no século XVII.",
                "Nos Estados Unidos, o nome virou Santa Claus e se misturou com histórias do folclore nórdico. A imagem do velhinho de roupa vermelha se firmou no século XIX, e o Papai Noel que as crianças brasileiras conhecem vem dessa mesma tradição.",
            ],
        },
    ],
    timeline: [
        { when: "séc. IV", text: "Nicolau é bispo de Mira, na Lícia." },
        { when: "séc. IV", text: "Segundo a tradição, passa pela perseguição de Diocleciano." },
        { when: "325", text: "Pode ter participado do Concílio de Niceia, mas não há prova." },
        { when: "séc. VI", text: "O túmulo em Mira já é muito visitado." },
        { when: "1087", text: "As relíquias são levadas para Bari." },
        { when: "séc. XVII", text: "A tradição holandesa de Sinterklaas chega à Nova Amsterdã." },
        { when: "séc. XIX", text: "A imagem de Santa Claus se firma nos Estados Unidos." },
    ],
    legacy: [
        "São Nicolau é padroeiro das crianças, dos marinheiros, dos comerciantes e de países como a Rússia e a Grécia.",
        "A tradição dos presentes e a figura do Papai Noel vêm da memória da generosidade dele. A Igreja lembra o santo, e não o personagem, no dia 6 de dezembro.",
        "No Oriente, onde se usa outro calendário, a festa dele é celebrada em 19 de dezembro.",
    ],
    music: [
        { text: "A memória de São Nicolau é facultativa e cai no Advento. Em 2026, 6 de dezembro é o 2º Domingo do Advento, que prevalece. Nas Missas desse tempo, mantenha os cantos de espera.", href: "/advento", link: "Ver cantos do Advento" },
        { text: "Vale lembrar o exemplo de caridade de Nicolau na catequese de crianças, sem antecipar os cantos de Natal na Missa.", href: "/natal", link: "Ver cantos do Natal" },
    ],
    sources: [
        { title: "Encyclopaedia Britannica: Saint Nicholas", url: "https://www.britannica.com/biography/Saint-Nicholas" },
        { title: "Vatican News: São Nicolau de Bari, bispo de Mira", url: "https://www.vaticannews.va/en/saints/12/06/saint-nicholas-of-bari--bishop-of-myra.print.html" },
        { title: "Jacopo de Varazze, Legenda Áurea (século XIII)" },
    ],
    updated: "2026-12-03",
};
