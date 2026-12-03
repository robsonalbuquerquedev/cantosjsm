import type { Metadata } from "next";
import SeasonPage from "@/components/tempos/SeasonPage";

// Atualiza a cada hora para as datas acompanharem o calendário.
export const revalidate = 3600;

export const metadata: Metadata = {
    title: {
        absolute: "Cantos da Páscoa | Cantos Litúrgicos Pascal",
    },
    description:
        "Descubra cantos litúrgicos para o Tempo Pascal, organizados por momento da Missa. Músicas que proclamam a Ressurreição de Cristo e a vitória da vida sobre a morte.",
    keywords: [
        "cantos da páscoa",
        "músicas para missa pascal",
        "cantos litúrgicos páscoa",
        "tempo pascal cantos",
        "aleluia páscoa",
    ],
    alternates: {
        canonical: "https://cantosjsm.com.br/pascoa",
    },
    openGraph: {
        title: "Cantos da Páscoa | Cantos Litúrgicos Pascal",
        description: "Descubra cantos litúrgicos para o Tempo Pascal, organizados por momento da Missa. Músicas que proclamam a Ressurreição de Cristo e a vitória da vida sobre a morte.",
        url: "https://cantosjsm.com.br/pascoa",
        siteName: "CantosJSM",
        type: "website",
        locale: "pt_BR",
    },
};

export default function PascoaPage() {
    return <SeasonPage season="pascoa" />;
}
