import type { Metadata } from "next";
import SeasonHero from "@/components/home/SeasonHero";
import LiturgiaDoDia from "@/components/liturgia/LiturgiaDoDia";
import MassGuide from "@/components/home/MassGuide";
import PrayAndLearn from "@/components/home/PrayAndLearn";
import HomeFaq from "@/components/home/HomeFaq";
import OtherProjects from "@/components/home/OtherProjects";
import { currentSegment, todayInBrazil } from "@/lib/liturgia";

// Regenera a página a cada hora para acompanhar o calendário litúrgico.
export const revalidate = 3600;

const url = "https://cantosjsm.com.br/";
const title = "CantosJSM | Cantos para a Missa por Tempo Litúrgico";
const description =
    "Cantos católicos organizados por tempo litúrgico e momento da Missa, com liturgia diária, guia litúrgico, guia do Rosário e formação para ministérios de música.";
const image = {
    url: `${url}og-home.png`,
    width: 1200,
    height: 630,
    alt: "CantosJSM - Cantos Litúrgicos e Guias Católicos",
};

export const metadata: Metadata = {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
        title,
        description,
        url,
        siteName: "CantosJSM",
        type: "website",
        locale: "pt_BR",
        images: [image],
    },
    twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [image.url],
    },
};

export default function Home() {
    const today = todayInBrazil();

    return (
        <div className="space-y-20 md:space-y-28">
            <SeasonHero today={today} />
            <LiturgiaDoDia compact />
            <MassGuide initialSeason={currentSegment(today).season} />
            <PrayAndLearn today={today} />
            <HomeFaq />

            <OtherProjects />
        </div>
    );
}
