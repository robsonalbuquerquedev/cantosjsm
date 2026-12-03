import PartPage from "./PartPage";
import type { LiturgicalSeason } from "@/types/song";

interface FinalContentProps {
    title?: string;
    liturgicalSeason: LiturgicalSeason;
}

export default function FinalContent({ title, liturgicalSeason }: FinalContentProps) {
    return <PartPage part="final" title={title} liturgicalSeason={liturgicalSeason} />;
}
