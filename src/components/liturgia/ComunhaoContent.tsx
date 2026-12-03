import PartPage from "./PartPage";
import type { LiturgicalSeason } from "@/types/song";

interface ComunhaoContentProps {
    title?: string;
    liturgicalSeason: LiturgicalSeason;
}

export default function ComunhaoContent({ title, liturgicalSeason }: ComunhaoContentProps) {
    return <PartPage part="comunhao" title={title} liturgicalSeason={liturgicalSeason} />;
}
