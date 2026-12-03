import PartPage from "./PartPage";
import type { LiturgicalSeason } from "@/types/song";

interface EntradaContentProps {
    title?: string;
    liturgicalSeason: LiturgicalSeason;
}

export default function EntradaContent({ title, liturgicalSeason }: EntradaContentProps) {
    return <PartPage part="entrada" title={title} liturgicalSeason={liturgicalSeason} />;
}
