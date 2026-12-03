import PartPage from "./PartPage";
import type { LiturgicalSeason } from "@/types/song";

interface OfertorioContentProps {
    title?: string;
    liturgicalSeason: LiturgicalSeason;
}

export default function OfertorioContent({ title, liturgicalSeason }: OfertorioContentProps) {
    return <PartPage part="ofertorio" title={title} liturgicalSeason={liturgicalSeason} />;
}
