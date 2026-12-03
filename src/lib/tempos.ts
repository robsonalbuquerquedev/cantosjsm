import type { SeasonKey } from "@/lib/liturgia";

/**
 * Conteúdo editorial de cada tempo litúrgico, usado por components/tempos/SeasonPage.tsx.
 * Para repaginar outro tempo, acrescente a entrada aqui e use <SeasonPage season="..." /> na rota.
 */
export interface SeasonContent {
    heading: string;
    lead: string;
    about: string[];
    facts: { label: string; value: string }[];
    tips: { title: string; text: string; href?: string; link?: string }[];
    /** slugs de lib/celebracoes.ts */
    celebrations: string[];
    celebrationsTitle: string;
    /** Próximo tempo, para a navegação no fim da página. */
    next?: { href: string; label: string; text: string };
}

export const SEASON_CONTENT: Partial<Record<SeasonKey, SeasonContent>> = {
    advento: {
        heading: "Cantos do Advento",
        lead: "O Advento é o tempo de preparar o coração para o Natal. Aqui estão os cantos da Missa, parte por parte, com orientações para escolher o que combina com a espera e a esperança deste tempo.",
        about: [
            "O Advento dura quatro semanas, do primeiro domingo até 24 de dezembro, e abre o ano litúrgico. Nele, a Igreja se prepara para duas vindas de Jesus: a que lembra no Natal e a que espera no fim dos tempos.",
            "Até 16 de dezembro, a liturgia olha mais para a vinda definitiva de Cristo. A partir do dia 17, volta-se à preparação imediata do Natal.",
            "A cor é o roxo, sinal de espera e conversão. No terceiro domingo, chamado Gaudete (“alegrai-vos”), pode-se usar o rosa, como sinal de alegria por o Natal estar perto.",
        ],
        facts: [
            { label: "Duração", value: "Quatro semanas, até 24 de dezembro" },
            { label: "Cor", value: "Roxo (rosa opcional no 3º domingo)" },
            { label: "Glória", value: "Não é cantado nos domingos; é cantado nas solenidades e festas, como 8 de dezembro" },
            { label: "Aleluia", value: "Continua sendo cantado" },
            { label: "Instrumentos", value: "Com moderação, sem antecipar a alegria do Natal" },
        ],
        tips: [
            {
                title: "Guarde os cantos de Natal para o Natal",
                text: "Nas missas do Advento, escolha cantos de espera, vigilância e esperança. Os cantos natalinos ficam para a Noite de Natal em diante.",
                href: "/natal",
                link: "Ver cantos do Natal",
            },
            {
                title: "Sem Glória nos domingos",
                text: "Os domingos do Advento não têm Glória. Em 8 de dezembro, solenidade da Imaculada Conceição, ele é cantado.",
                href: "/advento/gloria",
                link: "Ver cantos do Glória",
            },
            {
                title: "Alegria no terceiro domingo",
                text: "No Domingo Gaudete, a antífona de entrada começa com “Alegrai-vos sempre no Senhor”. Os cantos podem ganhar um tom mais alegre.",
                href: "/celebracoes/gaudete",
                link: "Entender o Domingo Gaudete",
            },
            {
                title: "O Aleluia continua",
                text: "Ao contrário da Quaresma, a Aclamação ao Evangelho mantém o Aleluia durante o Advento.",
                href: "/advento/aclamacao",
                link: "Ver aclamações do Advento",
            },
            {
                title: "Maria na espera",
                text: "Maria tem lugar de destaque no Advento: a Imaculada Conceição é celebrada em 8 de dezembro e o quarto domingo aproxima o Natal.",
                href: "/marianas",
                link: "Ver cantos marianos",
            },
        ],
        celebrationsTitle: "Datas do Advento e do Natal",
        celebrations: ["imaculada-conceicao", "nossa-senhora-de-guadalupe", "gaudete", "natal-do-senhor"],
        next: { href: "/natal", label: "Cantos do Natal", text: "O tempo que começa em 25 de dezembro." },
    },
    natal: {
        heading: "Cantos do Natal",
        lead: "O Natal celebra o nascimento de Jesus, a luz que vem ao mundo. Aqui estão os cantos da Missa, parte por parte, para a alegria deste tempo.",
        about: [
            "O Tempo do Natal começa na Missa da Vigília do Natal e vai até a festa do Batismo do Senhor. É o tempo de celebrar que Deus se fez um de nós.",
            "Os primeiros oito dias formam a oitava do Natal, que termina em 1º de janeiro, solenidade de Santa Maria, Mãe de Deus.",
            "No Brasil, a Epifania do Senhor é celebrada no domingo entre 2 e 8 de janeiro. Em seguida vem o Batismo do Senhor, que encerra o tempo.",
        ],
        facts: [
            { label: "Duração", value: "Do Natal, 25 de dezembro, ao Batismo do Senhor" },
            { label: "Cor", value: "Branco (ou dourado)" },
            { label: "Glória", value: "Cantado aos domingos, nas solenidades e nas festas" },
            { label: "Aleluia", value: "Cantado" },
            { label: "Missas de Natal", value: "Vigília, Noite, Aurora e Dia" },
        ],
        tips: [
            {
                title: "Quatro Missas de Natal",
                text: "O Missal tem textos próprios para a Vigília, a Missa da Noite, a da Aurora e a do Dia. Escolha cantos que combinem com o horário e o clima de cada uma.",
                href: "/natal/entrada",
                link: "Ver cantos de entrada do Natal",
            },
            {
                title: "O Glória volta",
                text: "Depois de omitido nos domingos do Advento, o Glória volta a ser cantado no Natal.",
                href: "/natal/gloria",
                link: "Ver cantos do Glória",
            },
            {
                title: "O Natal não acaba em 25 de dezembro",
                text: "Os cantos natalinos podem continuar durante todo o tempo, até a festa do Batismo do Senhor.",
                href: "/formacao-liturgica/dia-de-reis",
                link: "Entender a Epifania",
            },
            {
                title: "Sagrada Família e Mãe de Deus",
                text: "No domingo dentro da oitava e em 1º de janeiro, a liturgia celebra a Sagrada Família e Santa Maria, Mãe de Deus. Os cantos marianos têm lugar nessas Missas.",
                href: "/marianas",
                link: "Ver cantos marianos",
            },
        ],
        celebrationsTitle: "Datas do Natal",
        celebrations: ["natal-do-senhor", "sagrada-familia", "santa-maria-mae-de-deus"],
        next: { href: "/tempo-comum", label: "Cantos do Tempo Comum", text: "O tempo que segue o Batismo do Senhor." },
    },
    quaresma: {
        heading: "Cantos da Quaresma",
        lead: "A Quaresma é o tempo de conversão e de preparação para a Páscoa. Aqui estão os cantos da Missa, parte por parte, com orientações sobre o que muda neste tempo.",
        about: [
            "A Quaresma começa na Quarta-feira de Cinzas e prepara a Páscoa com oração, jejum e esmola. Dura quarenta dias, até a Quinta-feira Santa.",
            "A cor é o roxo, sinal de penitência. No quarto domingo, chamado Laetare (“alegra-te”), pode-se usar o rosa, como sinal de alegria por a Páscoa estar perto.",
            "A última semana é a Semana Santa, que começa no Domingo de Ramos e leva ao Tríduo Pascal.",
        ],
        facts: [
            { label: "Duração", value: "Da Quarta-feira de Cinzas até a Quinta-feira Santa" },
            { label: "Cor", value: "Roxo (rosa opcional no 4º domingo)" },
            { label: "Glória", value: "Não é cantado nos domingos; é cantado nas solenidades e festas, como São José e a Anunciação" },
            { label: "Aleluia", value: "Não é cantado" },
            { label: "Instrumentos", value: "Só para sustentar o canto, exceto no 4º domingo, nas solenidades e nas festas" },
        ],
        tips: [
            {
                title: "Sem Aleluia",
                text: "Na Quaresma, a Aclamação ao Evangelho usa um refrão próprio. Guarde o Aleluia para a Páscoa.",
                href: "/quaresma/aclamacao",
                link: "Ver aclamações da Quaresma",
            },
            {
                title: "Sem Glória nos domingos",
                text: "Os domingos da Quaresma não têm Glória. Ele volta nas solenidades de São José e da Anunciação e na Missa da Ceia do Senhor.",
                href: "/quaresma/gloria",
                link: "Ver cantos do Glória",
            },
            {
                title: "Cantos sóbrios e de conversão",
                text: "Prefira melodias simples e textos de perdão, conversão e confiança em Deus. Vale cuidar do Ato Penitencial com atenção.",
                href: "/quaresma/ato-penitencial",
                link: "Ver cantos do Ato Penitencial",
            },
            {
                title: "Instrumentos com sobriedade",
                text: "Os instrumentos servem só para sustentar o canto. A exceção é o 4º domingo (Laetare), as solenidades e as festas.",
            },
        ],
        celebrationsTitle: "Solenidades na Quaresma",
        celebrations: ["sao-jose", "anunciacao-do-senhor"],
        next: { href: "/pascoa", label: "Cantos da Páscoa", text: "O tempo que começa na Vigília Pascal." },
    },
    pascoa: {
        heading: "Cantos da Páscoa",
        lead: "A Páscoa proclama a Ressurreição de Cristo e a vitória da vida sobre a morte. Aqui estão os cantos da Missa, parte por parte, para os cinquenta dias deste tempo.",
        about: [
            "O Tempo Pascal dura cinquenta dias, do Domingo de Páscoa até Pentecostes. É chamado de “o grande domingo”, uma única festa que se estende por sete semanas.",
            "O círio pascal fica aceso nas celebrações durante todo o tempo, até Pentecostes. O segundo domingo é conhecido como Domingo da Misericórdia.",
            "No Brasil, a Ascensão do Senhor é celebrada no domingo, o 7º da Páscoa. O tempo termina em Pentecostes, com a vinda do Espírito Santo.",
        ],
        facts: [
            { label: "Duração", value: "Cinquenta dias, do Domingo de Páscoa a Pentecostes" },
            { label: "Cor", value: "Branco (vermelho em Pentecostes)" },
            { label: "Glória", value: "Cantado aos domingos, nas solenidades e nas festas" },
            { label: "Aleluia", value: "Volta a ser cantado" },
            { label: "Círio pascal", value: "Aceso durante todo o tempo" },
        ],
        tips: [
            {
                title: "O Aleluia volta",
                text: "Depois de omitido na Quaresma, o Aleluia volta a ser cantado, e o canto pode ganhar toda a festa deste tempo.",
                href: "/pascoa/aclamacao",
                link: "Ver aclamações da Páscoa",
            },
            {
                title: "Cinquenta dias de festa",
                text: "A alegria da Páscoa não acaba no domingo. Mantenha cantos de ressurreição, de vida nova e de louvor até Pentecostes.",
                href: "/pascoa/entrada",
                link: "Ver cantos de entrada da Páscoa",
            },
            {
                title: "A sequência pascal",
                text: "No Domingo de Páscoa, a sequência “Victimae paschali laudes” é cantada antes do Aleluia.",
                href: "/celebracoes/domingo-de-pascoa",
                link: "Entender o Domingo de Páscoa",
            },
            {
                title: "Pentecostes e o Espírito Santo",
                text: "No último domingo do tempo, os cantos ao Espírito Santo ganham o centro da celebração.",
                href: "/espirito-santo",
                link: "Ver cantos ao Espírito Santo",
            },
        ],
        celebrationsTitle: "Datas do Tempo Pascal",
        celebrations: ["domingo-de-pascoa", "ascensao-do-senhor", "pentecostes"],
        next: { href: "/tempo-comum", label: "Cantos do Tempo Comum", text: "O tempo que continua depois de Pentecostes." },
    },
    "tempo-comum": {
        heading: "Cantos do Tempo Comum",
        lead: "O Tempo Comum acompanha a vida de Jesus no dia a dia da Igreja. Aqui estão os cantos da Missa, parte por parte, para as semanas fora do Advento, do Natal, da Quaresma e da Páscoa.",
        about: [
            "O Tempo Comum é o mais longo do ano litúrgico, com 33 ou 34 semanas. Ele não celebra um aspecto especial do mistério de Cristo: acompanha esse mistério em sua totalidade.",
            "Divide-se em dois períodos: do dia seguinte ao Batismo do Senhor até a terça-feira antes da Quarta-feira de Cinzas, e da segunda-feira depois de Pentecostes até o sábado antes do 1º domingo do Advento.",
            "A cor é o verde, sinal de esperança e de crescimento. O último domingo do tempo é a solenidade de Cristo Rei do Universo.",
        ],
        facts: [
            { label: "Duração", value: "33 ou 34 semanas, em dois períodos" },
            { label: "Cor", value: "Verde" },
            { label: "Glória", value: "Cantado aos domingos" },
            { label: "Aleluia", value: "Cantado" },
            { label: "Último domingo", value: "Cristo Rei do Universo" },
        ],
        tips: [
            {
                title: "O tema vem do Evangelho",
                text: "No Tempo Comum, o tema de cada domingo vem das leituras. Escolha os cantos de entrada e de comunhão a partir do Evangelho do dia.",
                href: "/tempo-comum/entrada",
                link: "Ver cantos de entrada",
            },
            {
                title: "Glória e Creio aos domingos",
                text: "O Glória é cantado aos domingos do Tempo Comum, e o Creio é rezado ou cantado.",
                href: "/tempo-comum/gloria",
                link: "Ver cantos do Glória",
            },
            {
                title: "Repertório fixo para a assembleia aprender",
                text: "Como o tempo é longo, o Santo, o Cordeiro e o Amém podem ser os mesmos por várias semanas, para que a assembleia os cante bem.",
                href: "/tempo-comum/santo",
                link: "Ver cantos do Santo",
            },
            {
                title: "Solenidades e santos no meio do ano",
                text: "Várias solenidades caem no Tempo Comum, como a Santíssima Trindade, Corpus Christi, a Assunção e Cristo Rei, além de muitas memórias de santos.",
                href: "/formacao-liturgica/solenidades",
                link: "Ver as solenidades",
            },
        ],
        celebrationsTitle: "Solenidades no Tempo Comum",
        celebrations: [
            "santissima-trindade",
            "corpus-christi",
            "sagrado-coracao-de-jesus",
            "natividade-de-sao-joao-batista",
            "sao-pedro-e-sao-paulo",
            "assuncao-de-nossa-senhora",
            "nossa-senhora-aparecida",
            "todos-os-santos",
            "cristo-rei-do-universo",
        ],
        next: { href: "/advento", label: "Cantos do Advento", text: "O tempo que abre o ano litúrgico." },
    },
};
