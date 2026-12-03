import PartPage from "./PartPage";
import type { LiturgicalSeason } from "@/types/song";

interface AmemContentProps {
    title?: string;
    liturgicalSeason: LiturgicalSeason;
}

export default function AmemContent({ title, liturgicalSeason }: AmemContentProps) {
    return <PartPage part="amem" title={title} liturgicalSeason={liturgicalSeason} />;
}
