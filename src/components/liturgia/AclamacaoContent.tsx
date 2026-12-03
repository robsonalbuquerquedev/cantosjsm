import PartPage from "./PartPage";
import type { LiturgicalSeason } from "@/types/song";

interface AclamacaoContentProps {
    title?: string;
    liturgicalSeason: LiturgicalSeason;
}

export default function AclamacaoContent({ title, liturgicalSeason }: AclamacaoContentProps) {
    return <PartPage part="aclamacao" title={title} liturgicalSeason={liturgicalSeason} />;
}
