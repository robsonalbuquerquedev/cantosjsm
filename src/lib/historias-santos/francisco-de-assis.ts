import type { SaintStory } from "./types";

export const francisco: SaintStory = {
    description:
        "A vida de São Francisco de Assis: do jovem comerciante ao fundador dos franciscanos, o crucifixo de São Damião, o encontro com o sultão, o presépio de Greccio e o Cântico das Criaturas.",
    lead:
        "Francisco nasceu rico, sonhou com a glória das armas e acabou conhecido por escolher a pobreza. Em pouco mais de vinte anos de conversão, deixou uma família religiosa que existe até hoje, o presépio, e um dos primeiros cantos de louvor em língua italiana.",
    facts: [
        { label: "Nascimento", value: "1181 ou 1182, em Assis, na Itália" },
        { label: "Morte", value: "3 de outubro de 1226, na Porciúncula, perto de Assis" },
        { label: "Canonização", value: "16 de julho de 1228, pelo Papa Gregório IX" },
        { label: "Celebração", value: "4 de outubro (memória)" },
        { label: "Fundou", value: "A Ordem dos Frades Menores" },
        { label: "Padroeiro", value: "Da Itália (com Santa Catarina de Sena) e da ecologia" },
    ],
    chapters: [
        {
            id: "juventude",
            title: "Um jovem de Assis",
            years: "1181–1205",
            paragraphs: [
                "Francisco nasceu em Assis, na região da Úmbria, filho de Pedro de Bernardone, um rico comerciante de tecidos, e de dona Pica. Cresceu entre festas, roupas finas e o sonho de se tornar cavaleiro.",
                "Em 1202, Assis entrou em guerra com a vizinha Perúgia. Francisco lutou, foi derrotado na batalha de Collestrada e passou cerca de um ano preso, até que o pai pagou o resgate. Voltou doente e mudado, sem saber ainda para onde ir.",
                "Mais tarde, no Testamento, ele mesmo resumiria esse período: o Senhor o conduziu entre os leprosos, e o que antes lhe parecia amargo transformou-se em doçura. Esse encontro com os que a sociedade afastava marcou toda a sua vida.",
            ],
        },
        {
            id: "sao-damiao",
            title: "O crucifixo de São Damião",
            years: "1205–1206",
            paragraphs: [
                "Francisco rezava na pequena igreja de São Damião, quase em ruínas, quando ouviu do crucifixo, segundo os primeiros biógrafos, as palavras: “Francisco, vai e restaura a minha casa, que, como vês, está em ruínas”.",
                "Ele entendeu ao pé da letra. Vendeu tecidos da loja do pai para reformar a capela, e o pai, furioso, o levou diante do bispo de Assis. Por volta de 1206, em praça pública, Francisco devolveu até as roupas que vestia e passou a considerar Deus o único Pai.",
                "Só depois ele perceberia que a casa a restaurar não era feita de pedras, e sim a própria Igreja.",
            ],
        },
        {
            id: "irmaos",
            title: "Os primeiros irmãos",
            years: "1208–1210",
            paragraphs: [
                "Outros jovens de Assis se juntaram a ele, entre eles Bernardo de Quintavale, Pedro Cattani e Egídio. Abrindo o Evangelho, encontraram o caminho: vender o que tinham, dar aos pobres e seguir Jesus.",
                "Em 1209, Francisco escreveu uma regra breve e foi a Roma com seus companheiros. O Papa Inocêncio III aprovou o modo de vida do grupo, que passou a se chamar Frades Menores, os irmãos menores. Eles pregavam de dois em dois e tinham como casa a capela da Porciúncula, a Santa Maria dos Anjos.",
            ],
        },
        {
            id: "clara",
            title: "Clara",
            years: "1212",
            paragraphs: [
                "Clara, jovem de família nobre de Assis, ouvia Francisco pregar. Em 1212, na noite do Domingo de Ramos, deixou a casa dos pais e foi à Porciúncula, onde Francisco cortou seus cabelos em sinal de consagração.",
                "Pouco depois, Clara se instalou em São Damião. Dali nasceu a Ordem das Pobres Damas, hoje conhecidas como Clarissas.",
            ],
        },
        {
            id: "sultao",
            title: "O encontro com o sultão",
            years: "1219",
            paragraphs: [
                "Durante a Quinta Cruzada, Francisco viajou ao Egito. Em 1219, perto de Damieta, atravessou as linhas inimigas e foi recebido pelo sultão Malik al-Kamil.",
                "Não houve conversão nem acordo de paz. Mas Francisco voltou vivo e respeitado, e o episódio ficou como exemplo de diálogo sem armas, numa época de guerra entre cristãos e muçulmanos.",
            ],
        },
        {
            id: "regra-greccio",
            title: "A Regra e o presépio de Greccio",
            years: "1223",
            paragraphs: [
                "A comunidade crescia depressa e precisava de regras claras. Em 29 de novembro de 1223, o Papa Honório III aprovou a Regra definitiva dos Frades Menores.",
                "Menos de um mês depois, na noite de Natal, em Greccio, Francisco montou uma manjedoura com feno, um boi e um burro, para que o povo pudesse “ver” Belém. Houve Missa na gruta. Segundo Tomás de Celano, o primeiro biógrafo, Francisco, que não era padre, serviu como diácono e cantou o Evangelho. A tradição do presépio nasce dessa noite.",
            ],
        },
        {
            id: "la-verna",
            title: "La Verna e o Cântico das Criaturas",
            years: "1224–1225",
            paragraphs: [
                "Em setembro de 1224, no monte La Verna, Francisco recebeu os estigmas, as marcas da Paixão de Cristo em seu corpo. Ele é considerado o primeiro estigmatizado da história da Igreja.",
                "Doente e quase cego, ele passou o inverno seguinte perto de São Damião. Na primavera de 1225 compôs, em dialeto úmbrio e não em latim, o Cântico do Irmão Sol, também chamado Cântico das Criaturas. O texto louva a Deus pelo sol, pela lua e pelas estrelas, pelo vento, pela água, pelo fogo e pela terra, chamados de irmãos e irmãs. Mais tarde, acrescentou estrofes sobre o perdão e sobre a “irmã morte”.",
                "Os estudiosos o consideram um dos primeiros textos importantes da literatura italiana. E é, antes de tudo, um canto: Francisco o compôs para ser cantado pelos irmãos.",
            ],
        },
        {
            id: "morte",
            title: "A morte na Porciúncula",
            years: "1226–1228",
            paragraphs: [
                "Francisco morreu na noite de 3 de outubro de 1226, na Porciúncula, com cerca de 45 anos. Pediu para ser deitado no chão nu, em sinal de pobreza, e cantou até o fim. Foi sepultado em 4 de outubro.",
                "Em 16 de julho de 1228, menos de dois anos depois, o Papa Gregório IX o canonizou em Assis. Logo em seguida, começou a construção da basílica onde ele repousa.",
            ],
        },
    ],
    timeline: [
        { when: "1181–82", text: "Nasce em Assis." },
        { when: "1202", text: "Combate em Collestrada e cerca de um ano de prisão em Perúgia." },
        { when: "1205", text: "A mensagem do crucifixo de São Damião." },
        { when: "c. 1206", text: "Devolve suas roupas ao pai diante do bispo de Assis." },
        { when: "1209", text: "O Papa Inocêncio III aprova o modo de vida dos primeiros irmãos." },
        { when: "1212", text: "Clara se consagra e se instala em São Damião." },
        { when: "1219", text: "Encontra o sultão Malik al-Kamil, no Egito." },
        { when: "1223", text: "Regra aprovada por Honório III; presépio de Greccio." },
        { when: "1224", text: "Recebe os estigmas em La Verna." },
        { when: "1225", text: "Compõe o Cântico das Criaturas." },
        { when: "1226", text: "Morre na Porciúncula, em 3 de outubro." },
        { when: "1228", text: "É canonizado por Gregório IX, em 16 de julho." },
    ],
    legacy: [
        "A família franciscana é hoje formada por vários ramos de frades (Menores, Conventuais e Capuchinhos), pelas Clarissas e por leigos da Ordem Franciscana Secular.",
        "O Papa Pio XII o declarou, com Santa Catarina de Sena, padroeiro da Itália, e São João Paulo II o proclamou padroeiro da ecologia em 1979. Em 1986, foi em Assis que João Paulo II reuniu líderes de várias religiões para rezar pela paz.",
        "Em 2013, o cardeal Jorge Bergoglio escolheu o nome Francisco ao ser eleito Papa, em homenagem ao santo de Assis.",
        "A famosa oração “Senhor, fazei de mim um instrumento da vossa paz” costuma ser atribuída a Francisco, mas não foi escrita por ele. Ela apareceu pela primeira vez em 1912, na França, e inspira-se no espírito franciscano.",
    ],
    music: [
        { text: "O Cântico das Criaturas é um canto de louvor a Deus pela criação, e vale como inspiração para escolher cantos de louvor e de ação de graças.", href: "/hinos", link: "Ver hinos" },
        { text: "Em Greccio, Francisco cantou o Evangelho na noite de Natal. Para a celebração do Natal na sua comunidade, veja os cantos do tempo.", href: "/natal", link: "Ver cantos do Natal" },
        { text: "Na Missa de 4 de outubro, que cai no Tempo Comum, os cantos de louvor e de simplicidade combinam com o espírito do santo.", href: "/tempo-comum", link: "Ver cantos do Tempo Comum" },
    ],
    sources: [
        { title: "Franciscan Media: Cronologia da vida de São Francisco", url: "https://www.franciscanmedia.org/franciscan-tradition-and-resources/chronology-of-the-life-of-st-francis/" },
        { title: "Vatican News: São Francisco de Assis", url: "https://www.vaticannews.va/en/saints/10/04/st--francis-of-assisi--founder-of-the-franciscan--order--patron-.print.html" },
        { title: "Encyclopaedia Britannica: Saint Francis of Assisi", url: "https://www.britannica.com/biography/Saint-Francis-of-Assisi" },
        { title: "Tomás de Celano, Vida primeira de São Francisco (c. 1229); São Boaventura, Legenda maior (c. 1263); Testamento de São Francisco (1226)" },
    ],
    updated: "2026-12-02",
};
