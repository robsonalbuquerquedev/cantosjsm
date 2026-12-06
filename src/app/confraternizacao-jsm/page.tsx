import type { Metadata } from "next";
import PainelClient from "@/components/confraternizacao/PainelClient";

// Página interna do grupo: fora dos buscadores e do sitemap.
export const metadata: Metadata = {
    title: { absolute: "Confraternização JSM | CantosJSM" },
    description: "Dinâmicas de interação para a confraternização da Juventude de Santa Maria.",
    robots: { index: false, follow: false },
};

export default function ConfraternizacaoPage() {
    return <PainelClient />;
}
