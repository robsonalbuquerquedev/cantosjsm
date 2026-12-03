export interface FormacaoItem {
    title: string;
    description: string;
    status: "coming-soon" | "active";
    href?: string;
}

export const formacaoData: FormacaoItem[] = [
    {
        title: "Canto Litúrgico × Canto Religioso",
        description:
            "Entenda as diferenças entre o canto que serve à ação litúrgica da Igreja e o canto de devoção religiosa.",
        status: "active",
        href: "/formacao-liturgica/canto-liturgico-vs-canto-religioso",
    },
    {
        title: "Solenidades",
        description:
            "Conheça as maiores celebrações do calendário litúrgico e o seu significado para a Igreja.",
        status: "active",
        href: "/formacao-liturgica/solenidades",
    },
    {
        title: "Dia de Reis (Epifania do Senhor)",
        description:
            "Entenda o significado litúrgico da Epifania, os símbolos dos Reis Magos, a estrela, os dons e os cantos próprios desta celebração.",
        status: "active",
        href: "/formacao-liturgica/dia-de-reis",
    },
    {
        title: "Histórias dos Santos",
        description:
            "A vida, o testemunho e a espiritualidade dos santos que marcaram a história da Igreja.",
        status: "active",
        href: "/formacao-liturgica/historias-dos-santos",
    },
    {
        title: "Símbolos da Liturgia",
        description:
            "Descubra o significado dos objetos, cores e sinais usados nas celebrações litúrgicas.",
        status: "active",
        href: "/formacao-liturgica/simbolos-da-liturgia",
    },
    {
        title: "Gestos da Missa",
        description:
            "Entenda os gestos, posturas e atitudes corporais que expressam a fé durante a Missa.",
        status: "active",
        href: "/formacao-liturgica/gestos-da-missa",
    },
];
