import type { Metadata } from "next";
import SeasonPage from "@/components/tempos/SeasonPage";

// Atualiza a cada hora para as datas acompanharem o calendário.
export const revalidate = 3600;

export const metadata: Metadata = {
    title: {
        absolute: "Cantos da Quaresma | Cantos Litúrgicos Quaresmais",
    },
    description:
        "Cantos litúrgicos para o Tempo da Quaresma, organizados por cada parte da Missa. Músicas voltadas à conversão, penitência e preparação para a Páscoa.",
    keywords: [
        "cantos da quaresma",
        "músicas para missa quaresmal",
        "cantos penitenciais",
        "quaresma liturgia",
        "ministério de música quaresma",
    ],
    alternates: {
        canonical: "https://cantosjsm.com.br/quaresma",
    },
    openGraph: {
        title: "Cantos da Quaresma | Cantos Litúrgicos Quaresmais",
        description: "Cantos litúrgicos para o Tempo da Quaresma, organizados por cada parte da Missa. Músicas voltadas à conversão, penitência e preparação para a Páscoa.",
        url: "https://cantosjsm.com.br/quaresma",
        siteName: "CantosJSM",
        type: "website",
        locale: "pt_BR",
    },
};

export default function QuaresmaPage() {
    return <SeasonPage season="quaresma" />;
}
