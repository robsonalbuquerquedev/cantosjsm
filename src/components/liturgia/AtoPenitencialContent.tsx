import PartPage from "./PartPage";
import type { LiturgicalSeason } from "@/types/song";

interface AtoPenitencialContentProps {
    title?: string;
    liturgicalSeason: LiturgicalSeason;
}

export default function AtoPenitencialContent({ title, liturgicalSeason }: AtoPenitencialContentProps) {
    return <PartPage part="ato-penitencial" title={title} liturgicalSeason={liturgicalSeason} />;
}
