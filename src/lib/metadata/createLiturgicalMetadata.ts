import type { Metadata } from "next";
import { SEASONS } from "../liturgia";

type LiturgicalMetadataProps = {
    part: string;
    season: string;
    canonical: string;
};

export function createLiturgicalMetadata({
    part,
    season,
    canonical,
}: LiturgicalMetadataProps): Metadata {
    const inSeason = Object.values(SEASONS).find((s) => s.label === season)?.inSeason ?? `em ${season}`;
    return {
        title: {
            absolute: `Cantos de ${part} | ${season} — Cantos Litúrgicos`
        },

        description: `Encontre cantos litúrgicos de ${part.toLowerCase()} ${inSeason}, organizados conforme a liturgia da Missa, para ministérios de música e celebrações.`,

        alternates: {
            canonical
        }
    };
}
