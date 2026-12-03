import PartPage from "./PartPage";
import type { LiturgicalSeason } from "@/types/song";

interface GloriaContentProps {
    title?: string;
    liturgicalSeason: LiturgicalSeason;
}

export default function GloriaContent({ title, liturgicalSeason }: GloriaContentProps) {
    return <PartPage part="gloria" title={title} liturgicalSeason={liturgicalSeason} />;
}
