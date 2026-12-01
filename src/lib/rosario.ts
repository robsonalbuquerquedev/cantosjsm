/** Orações e mistérios do Rosário, usados no guia e no contador de contas. */
import { mysteriesOfDay } from "@/lib/liturgia";

export const PRAYERS = {
    sinal: { name: "Sinal da Cruz", text: "Em nome do Pai, e do Filho, e do Espírito Santo. Amém." },
    creio: {
        name: "Creio",
        text: "Creio em Deus Pai todo-poderoso, criador do céu e da terra; e em Jesus Cristo, seu único Filho, nosso Senhor; que foi concebido pelo poder do Espírito Santo; nasceu da Virgem Maria; padeceu sob Pôncio Pilatos; foi crucificado, morto e sepultado; desceu à mansão dos mortos; ressuscitou ao terceiro dia; subiu aos céus; está sentado à direita de Deus Pai todo-poderoso, donde há de vir a julgar os vivos e os mortos. Creio no Espírito Santo; na Santa Igreja Católica; na comunhão dos santos; na remissão dos pecados; na ressurreição da carne; na vida eterna. Amém.",
    },
    paiNosso: {
        name: "Pai Nosso",
        text: "Pai nosso, que estais nos céus, santificado seja o vosso nome; venha a nós o vosso reino; seja feita a vossa vontade, assim na terra como no céu. O pão nosso de cada dia nos dai hoje; perdoai-nos as nossas ofensas, assim como nós perdoamos a quem nos tem ofendido; e não nos deixeis cair em tentação, mas livrai-nos do mal. Amém.",
    },
    aveMaria: {
        name: "Ave Maria",
        text: "Ave Maria, cheia de graça, o Senhor é convosco; bendita sois vós entre as mulheres, e bendito é o fruto do vosso ventre, Jesus. Santa Maria, Mãe de Deus, rogai por nós, pecadores, agora e na hora de nossa morte. Amém.",
    },
    gloria: {
        name: "Glória",
        text: "Glória ao Pai, ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém.",
    },
    salveRainha: {
        name: "Salve Rainha",
        text: "Salve, Rainha, Mãe de misericórdia, vida, doçura e esperança nossa, salve! A vós bradamos, os degredados filhos de Eva; a vós suspiramos, gemendo e chorando neste vale de lágrimas. Eia, pois, advogada nossa, esses vossos olhos misericordiosos a nós volvei; e, depois deste desterro, mostrai-nos Jesus, bendito fruto do vosso ventre. Ó clemente, ó piedosa, ó doce sempre Virgem Maria. Rogai por nós, santa Mãe de Deus, para que sejamos dignos das promessas de Cristo. Amém.",
    },
    saoMiguel: {
        name: "Oração a São Miguel Arcanjo",
        text: "São Miguel Arcanjo, defendei-nos no combate; sede o nosso refúgio contra as maldades e ciladas do demônio. Ordene-lhe Deus, instantemente o pedimos; e vós, príncipe da milícia celeste, pela virtude divina, precipitai no inferno a Satanás e a todos os espíritos malignos, que andam pelo mundo para perder as almas. Amém.",
    },
};

export type PrayerKey = keyof typeof PRAYERS;

export const MYSTERY_KEYS = ["gozosos", "luminosos", "dolorosos", "gloriosos"] as const;
export type MysteryKey = (typeof MYSTERY_KEYS)[number];

export const MYSTERY_SETS: Record<MysteryKey, { name: string; theme: string; days: string; list: string[] }> = {
    gozosos: {
        name: "Gozosos",
        theme: "Alegria",
        days: "Segunda e sábado",
        list: [
            "Anunciação do Anjo a Maria",
            "Visitação de Maria a Isabel",
            "Nascimento de Jesus em Belém",
            "Apresentação de Jesus no Templo",
            "Perda e reencontro de Jesus no Templo",
        ],
    },
    luminosos: {
        name: "Luminosos",
        theme: "Luz",
        days: "Quinta",
        list: [
            "Batismo de Jesus no Jordão",
            "Milagre nas Bodas de Caná",
            "Anúncio do Reino de Deus",
            "Transfiguração de Jesus",
            "Instituição da Eucaristia",
        ],
    },
    dolorosos: {
        name: "Dolorosos",
        theme: "Paixão",
        days: "Terça e sexta",
        list: [
            "Agonia de Jesus no Horto",
            "Flagelação de Jesus",
            "Coroação de espinhos",
            "Jesus carrega a cruz",
            "Crucifixão e morte de Jesus",
        ],
    },
    gloriosos: {
        name: "Gloriosos",
        theme: "Glória",
        days: "Quarta e domingo",
        list: [
            "Ressurreição de Jesus",
            "Ascensão de Jesus ao Céu",
            "Vinda do Espírito Santo",
            "Assunção de Nossa Senhora",
            "Coroação de Maria no Céu",
        ],
    },
};

/** Conjunto de mistérios rezado na data, conforme o calendário do site. */
export function mysteryKeyOf(date: Date): MysteryKey {
    const today = mysteriesOfDay(date).name;
    return MYSTERY_KEYS.find((key) => today === `Mistérios ${MYSTERY_SETS[key].name}`) ?? "gozosos";
}

export interface Step {
    prayer: PrayerKey;
    /** 0 = orações iniciais; 1 a 5 = dezenas; 6 = encerramento */
    decade: number;
    /** Conta atual: 0 = conta grande, 1 em diante = contas pequenas. Sem valor, não há conta. */
    bead?: number;
}

export const STEPS: Step[] = [
    { prayer: "sinal", decade: 0 },
    { prayer: "creio", decade: 0 },
    { prayer: "paiNosso", decade: 0, bead: 0 },
    ...[1, 2, 3].map((bead): Step => ({ prayer: "aveMaria", decade: 0, bead })),
    { prayer: "gloria", decade: 0 },
    ...[1, 2, 3, 4, 5].flatMap((decade): Step[] => [
        { prayer: "paiNosso", decade, bead: 0 },
        ...Array.from({ length: 10 }, (_, i): Step => ({ prayer: "aveMaria", decade, bead: i + 1 })),
        { prayer: "gloria", decade },
    ]),
    { prayer: "salveRainha", decade: 6 },
];
