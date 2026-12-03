import type { Metadata } from "next";
import SeasonPage from "@/components/tempos/SeasonPage";

// Atualiza a cada hora para as datas acompanharem o calendário.
export const revalidate = 3600;

export const metadata: Metadata = {
    title: {
        absolute: "Cantos do Natal | Cantos Litúrgicos Natalinos",
    },
    description:
        "Cantos litúrgicos para o Tempo do Natal, organizados por cada parte da Missa. Músicas que celebram o nascimento de Jesus Cristo com alegria, luz e espiritualidade.",
    keywords: [
        "cantos de natal litúrgicos",
        "músicas para missa de natal",
        "cantos natalinos igreja",
        "ministério de música natal",
        "entrada natal",
        "comunhão natal",
    ],
    alternates: {
        canonical: "https://cantosjsm.com.br/natal",
    },
    openGraph: {
        title: "Cantos do Natal | Cantos Litúrgicos Natalinos",
        description: "Cantos litúrgicos para o Tempo do Natal, organizados por cada parte da Missa. Músicas que celebram o nascimento de Jesus Cristo com alegria, luz e espiritualidade.",
        url: "https://cantosjsm.com.br/natal",
        siteName: "CantosJSM",
        type: "website",
        locale: "pt_BR",
    },
};

export default function NatalPage() {
    return <SeasonPage season="natal" />;
}
