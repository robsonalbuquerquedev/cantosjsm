import PartPage from "./PartPage";
import type { LiturgicalSeason } from "@/types/song";

interface SantoContentProps {
    title?: string;
    liturgicalSeason: LiturgicalSeason;
}

export default function SantoContent({ title, liturgicalSeason }: SantoContentProps) {
    return <PartPage part="santo" title={title} liturgicalSeason={liturgicalSeason} />;
}
