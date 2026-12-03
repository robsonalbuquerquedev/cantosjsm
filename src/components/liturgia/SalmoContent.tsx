import PartPage from "./PartPage";
import type { LiturgicalSeason } from "@/types/song";

interface SalmoContentProps {
    title?: string;
    liturgicalSeason: LiturgicalSeason;
}

export default function SalmoContent({ title, liturgicalSeason }: SalmoContentProps) {
    return <PartPage part="salmo" title={title} liturgicalSeason={liturgicalSeason} />;
}
