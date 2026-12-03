import type { SeasonKey } from "@/lib/liturgia";

export type PartKey =
    | "entrada"
    | "ato-penitencial"
    | "gloria"
    | "salmo"
    | "aclamacao"
    | "ofertorio"
    | "santo"
    | "amem"
    | "cordeiro"
    | "comunhao"
    | "pos-comunhao"
    | "final";

/** Ordem em que as partes aparecem na Missa (usada para "antes" e "depois"). */
export const MASS_ORDER: PartKey[] = [
    "entrada",
    "ato-penitencial",
    "gloria",
    "salmo",
    "aclamacao",
    "ofertorio",
    "santo",
    "amem",
    "cordeiro",
    "comunhao",
    "pos-comunhao",
    "final",
];

export interface PartInfo {
    label: string;
    /** h1 padrão da página. */
    title: string;
    /** Subtítulo do texto de apresentação. */
    heading: string;
    intro: string[];
}

export const PARTS: Record<PartKey, PartInfo> = {
    entrada: {
        label: "Entrada",
        title: "Canto de Entrada",
        heading: "O que é o Canto de Entrada?",
        intro: [
            "O Canto de Entrada é o primeiro momento musical da missa. Ele acolhe a comunidade, desperta o coração para Deus e marca o início da celebração. Não é apenas um canto, mas um convite: “Estamos juntos, vamos caminhar como povo de Deus”.",
            "A função principal deste canto é unir todos os fiéis em um só sentimento. Ele acompanha a procissão inicial — quando o padre e os ministros entram — e deve expressar alegria, esperança e comunhão. Também ajuda cada pessoa a deixar preocupações de lado e entrar espiritualmente na liturgia.",
            "Aqui você encontra trechos permitidos de cantos de Entrada, organizados por nome, tom e estilo. Eles foram escolhidos com carinho para apoiar ministérios de música que desejam servir com dedicação e qualidade.",
        ],
    },
    "ato-penitencial": {
        label: "Ato Penitencial",
        title: "Ato Penitencial",
        heading: "Pedir perdão para celebrar",
        intro: [
            "O Ato Penitencial abre a celebração com um gesto de humildade. A comunidade reconhece que precisa da misericórdia de Deus e pede perdão antes de ouvir a Palavra e de participar da Eucaristia.",
            "Pode ser rezado ou cantado. Quando é cantado, costuma ser o “Senhor, tende piedade”, uma súplica simples que todos podem repetir juntos.",
            "Aqui você encontra trechos permitidos de cantos para o Ato Penitencial, pensados para apoiar ministérios de música com simplicidade e reverência.",
        ],
    },
    gloria: {
        label: "Glória",
        title: "Glória",
        heading: "Louvor ao Deus que nos salva",
        intro: [
            "O Glória é um dos hinos mais antigos da Igreja. Ele começa com o canto dos anjos na noite de Belém e continua como louvor ao Pai, ao Filho e ao Espírito Santo.",
            "É cantado aos domingos, fora do Advento e da Quaresma, e nas solenidades e festas. Nos domingos do Advento e da Quaresma ele é omitido.",
            "Aqui você encontra trechos permitidos de cantos do Glória, para ministérios de música que querem conduzir a assembleia no louvor.",
        ],
    },
    salmo: {
        label: "Salmo",
        title: "Salmo Responsorial",
        heading: "A resposta da assembleia à Palavra",
        intro: [
            "O salmo responsorial responde à primeira leitura. Um salmista canta os versos, e a assembleia responde com um refrão, que ajuda todos a rezar a Palavra que acabaram de ouvir.",
            "O salmo faz parte da Liturgia da Palavra. Por isso, o texto do dia vem do Lecionário e muda a cada celebração.",
            "Aqui você encontra trechos permitidos de salmos e refrões, para apoiar o ministério de música na preparação.",
        ],
    },
    aclamacao: {
        label: "Aclamação",
        title: "Aclamação ao Evangelho",
        heading: "A alegria de acolher o Evangelho",
        intro: [
            "A Aclamação ao Evangelho é um momento de alegria e expectativa. Antes de ouvir as palavras de Jesus, a comunidade proclama o “Aleluia” — ou um refrão próprio, no caso da Quaresma — como sinal de fé e acolhida.",
            "Esse canto convida todos os fiéis a ficarem de pé e se prepararem para escutar o Evangelho com atenção e coração aberto. É um gesto bonito de respeito e amor à Palavra de Deus.",
            "Aqui você encontra trechos permitidos de aclamações que ajudam a comunidade a viver esse momento com entusiasmo, fé e reverência.",
        ],
    },
    ofertorio: {
        label: "Ofertório",
        title: "Canto de Ofertório",
        heading: "Oferecer a vida ao Senhor",
        intro: [
            "No Ofertório, levamos ao altar pão, vinho e também nossa vida, nosso trabalho e nossa gratidão. É um momento de entrega sincera, em que tudo é colocado nas mãos de Deus.",
            "O canto desse momento deve transmitir serenidade e espiritualidade, ajudando a comunidade a rezar de forma profunda enquanto os dons são apresentados.",
            "Nesta página você encontra trechos de cantos apropriados para o Ofertório, pensados para apoiar ministérios de música com beleza e devoção.",
        ],
    },
    santo: {
        label: "Santo",
        title: "Santo",
        heading: "Com os anjos, cantamos “Santo, Santo, Santo”",
        intro: [
            "O Santo é a aclamação de toda a assembleia no início da Oração Eucarística. Com ele, a comunidade se une ao canto dos anjos que o profeta Isaías ouviu diante de Deus.",
            "É uma das partes que o povo canta por inteiro, junto com o padre. Por isso, vale escolher uma melodia que todos consigam cantar com firmeza.",
            "Aqui você encontra trechos permitidos de cantos do Santo, para ministérios de música que querem conduzir esse momento solene.",
        ],
    },
    amem: {
        label: "Amém",
        title: "Amém",
        heading: "O “sim” de toda a comunidade",
        intro: [
            "No final da Oração Eucarística, o padre eleva o pão e o vinho e proclama “Por Cristo, com Cristo e em Cristo”. A assembleia responde com o “Amém”, que significa “assim seja” e confirma tudo o que foi rezado.",
            "Quando é cantado, o Amém deve ser firme e breve, para que a resposta de todos seja clara.",
            "Aqui você encontra trechos permitidos de cantos do Amém, para ministérios de música que querem valorizar essa resposta da comunidade.",
        ],
    },
    cordeiro: {
        label: "Cordeiro",
        title: "Cordeiro de Deus",
        heading: "Cordeiro de Deus, dai-nos a paz",
        intro: [
            "O Cordeiro de Deus acompanha a fração do pão. A comunidade pede a Jesus misericórdia e paz, chamando-o pelo nome com que João Batista o apresentou.",
            "O canto pode ser repetido quantas vezes forem necessárias para acompanhar o gesto, e na última vez termina com “dai-nos a paz”.",
            "Aqui você encontra trechos permitidos de cantos do Cordeiro, para ministérios de música que querem conduzir esse momento com calma.",
        ],
    },
    comunhao: {
        label: "Comunhão",
        title: "Canto de Comunhão",
        heading: "O encontro com o Senhor",
        intro: [
            "O canto de Comunhão acompanha um dos momentos mais íntimos da missa. Ele ajuda a comunidade a permanecer em oração enquanto os fiéis recebem o Corpo de Cristo.",
            "A música deve transmitir paz, reverência e gratidão. É um momento de encontro pessoal com Jesus, que alimenta e fortalece a fé.",
            "Aqui você encontra trechos permitidos de cantos de Comunhão que ajudam a tornar este momento ainda mais profundo.",
        ],
    },
    "pos-comunhao": {
        label: "Pós-Comunhão",
        title: "Canto de Pós-Comunhão",
        heading: "Agradecer o dom recebido",
        intro: [
            "Depois da comunhão, a comunidade pode ficar em silêncio ou cantar um salmo ou um hino de louvor. É o momento de agradecer pelo dom recebido.",
            "O canto deve ser calmo e breve, sem tirar a atenção da oração pessoal de quem acabou de comungar.",
            "Aqui você encontra trechos permitidos de cantos de Pós-Comunhão, para ministérios de música que querem apoiar esse momento de gratidão.",
        ],
    },
    final: {
        label: "Final",
        title: "Canto Final",
        heading: "Sair em missão",
        intro: [
            "O canto final encerra a celebração e envia a comunidade para a missão diária de viver o Evangelho. É um momento alegre e motivador.",
            "Esse canto não é obrigatório, mas é uma tradição bonita que reforça a unidade e o espírito fraterno da comunidade.",
            "Aqui você encontra trechos permitidos para esse momento especial de envio e gratidão.",
        ],
    },
};

export interface PartNote {
    text: string;
    href?: string;
    link?: string;
}

/** Observações que dependem do tempo litúrgico. Chave: "<parte>:<tempo>". */
export const PART_NOTES: Partial<Record<`${PartKey}:${SeasonKey}`, PartNote>> = {
    "gloria:advento": {
        text: "Nos domingos do Advento o Glória não é cantado. Ele volta nas solenidades e festas, como a Imaculada Conceição (8 de dezembro), e na Missa do Natal. Use os cantos desta lista nessas celebrações.",
        href: "/celebracoes/imaculada-conceicao",
        link: "Ver a Imaculada Conceição",
    },
    "gloria:quaresma": {
        text: "Nos domingos da Quaresma o Glória não é cantado. Ele volta nas solenidades e festas, como São José (19 de março) e a Anunciação (25 de março), na Missa da Ceia do Senhor e na Vigília Pascal.",
        href: "/celebracoes/sao-jose",
        link: "Ver São José",
    },
    "aclamacao:quaresma": {
        text: "Na Quaresma não se canta o Aleluia. No lugar dele, a assembleia aclama o Evangelho com um refrão próprio. O Aleluia volta na Páscoa.",
    },
    "aclamacao:advento": {
        text: "No Advento o Aleluia continua sendo cantado, ao contrário da Quaresma.",
    },
    "entrada:advento": {
        text: "Escolha cantos de espera, vigilância e esperança. Deixe os cantos de Natal para a Noite de Natal em diante.",
        href: "/natal",
        link: "Ver cantos do Natal",
    },
    "final:advento": {
        text: "Mesmo no canto final, guarde os cantos de Natal para o Natal e prefira cantos de esperança e de missão.",
    },
};
