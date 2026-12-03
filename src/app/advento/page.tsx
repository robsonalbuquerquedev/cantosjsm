import type { Metadata } from "next";
import SeasonPage from "@/components/tempos/SeasonPage";

// Atualiza a cada hora para o contador e as datas acompanharem o calendário.
export const revalidate = 3600;

export const metadata: Metadata = {
    title: {
        absolute: "Cantos do Advento | Cantos Litúrgicos para a Missa",
    },
    description:
        "Encontre cantos litúrgicos para o Tempo do Advento, organizados por cada momento da Missa. Uma preparação espiritual para o Natal, com músicas adequadas à espera, vigilância e esperança cristã.",
    keywords: [
        "cantos do advento",
        "músicas para missa do advento",
        "cantos litúrgicos advento",
        "ministério de música advento",
        "entrada advento",
        "salmo advento",
    ],
    alternates: {
        canonical: "https://cantosjsm.com.br/advento",
    },
    openGraph: {
        title: "Cantos do Advento | Cantos Litúrgicos para a Missa",
        description: "Cantos litúrgicos do Advento, organizados por cada momento da Missa.",
        url: "https://cantosjsm.com.br/advento",
        siteName: "CantosJSM",
        type: "website",
        locale: "pt_BR",
    },
};

export default function AdventoPage() {
    return <SeasonPage season="advento" />;
}
