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
};
