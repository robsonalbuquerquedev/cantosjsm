import type { Metadata } from "next";
import SeasonPage from "@/components/tempos/SeasonPage";

// Atualiza a cada hora para as datas acompanharem o calendário.
export const revalidate = 3600;

export const metadata: Metadata = {
    title: {
        absolute: "Cantos do Tempo Comum | Cantos Litúrgicos para a Missa",
    },
    description:
        "Explore cantos litúrgicos para o Tempo Comum, organizados por cada momento da Missa. Músicas que acompanham a vida cotidiana da Igreja e o seguimento de Cristo.",
    keywords: [
        "cantos do tempo comum",
        "músicas para missa tempo comum",
        "liturgia tempo comum",
        "cantos católicos missa",
        "ministério de música tempo comum",
    ],
    alternates: {
        canonical: "https://cantosjsm.com.br/tempo-comum",
    },
    openGraph: {
        title: "Cantos do Tempo Comum | Cantos Litúrgicos para a Missa",
        description: "Explore cantos litúrgicos para o Tempo Comum, organizados por cada momento da Missa. Músicas que acompanham a vida cotidiana da Igreja e o seguimento de Cristo.",
        url: "https://cantosjsm.com.br/tempo-comum",
        siteName: "CantosJSM",
        type: "website",
        locale: "pt_BR",
    },
};

export default function TempoComumPage() {
    return <SeasonPage season="tempo-comum" />;
}
