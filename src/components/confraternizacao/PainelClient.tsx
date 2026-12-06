"use client";

import dynamic from "next/dynamic";

// Só roda no navegador (usa localStorage, áudio e tela cheia).
const Painel = dynamic(() => import("./Painel"), {
    ssr: false,
    loading: () => (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0f1b38] text-white">
            Carregando dinâmicas…
        </div>
    ),
});

export default function PainelClient() {
    return <Painel />;
}
