import type { Metadata } from "next";
import { lerSorteio } from "@/lib/amigo-chocolate/dados";
import AmigoChocolate from "./AmigoChocolate";

export const metadata: Metadata = {
    title: "Amigo Chocolate",
    description: "Descubra o seu amigo chocolate com o seu código secreto.",
    robots: { index: false, follow: false },
};

// Lê a variável a cada acesso, sem fixar a lista no momento do build.
export const dynamic = "force-dynamic";

export default function Page() {
    // Para o navegador vão somente os nomes, nunca os amigos ou os códigos.
    const nomes = Object.keys(lerSorteio()).sort((a, b) => a.localeCompare(b, "pt-BR"));
    return <AmigoChocolate nomes={nomes} />;
}
