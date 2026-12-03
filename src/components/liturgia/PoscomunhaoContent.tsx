import PartPage from "./PartPage";
import type { LiturgicalSeason } from "@/types/song";

interface PosComunhaoContentProps {
    title?: string;
    liturgicalSeason: LiturgicalSeason;
}

export default function PosComunhaoContent({ title, liturgicalSeason }: PosComunhaoContentProps) {
    return <PartPage part="pos-comunhao" title={title} liturgicalSeason={liturgicalSeason} />;
}
