import PartPage from "./PartPage";
import type { LiturgicalSeason } from "@/types/song";

interface CordeiroContentProps {
    title?: string;
    liturgicalSeason: LiturgicalSeason;
}

export default function CordeiroContent({ title, liturgicalSeason }: CordeiroContentProps) {
    return <PartPage part="cordeiro" title={title} liturgicalSeason={liturgicalSeason} />;
}
