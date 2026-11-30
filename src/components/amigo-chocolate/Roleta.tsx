"use client";

import { useEffect, useRef } from "react";
import type { Visor } from "@/lib/amigo-chocolate/useRoleta";

const FASES = { 1: "Girando a toda velocidade", 2: "Reduzindo", 3: "Quase parando" };

export default function Roleta({ visor }: { visor: Visor }) {
    const fita = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        fita.current?.animate(
            [{ transform: "translateY(-16px)" }, { transform: "translateY(0)" }],
            { duration: Math.min(visor.duracao, 260), easing: "ease-out" }
        );
    }, [visor.passo, visor.duracao]);

    return (
        <div>
            {/* os nomes passam rápido demais para leitores de tela */}
            <div aria-hidden="true" className="relative h-52 overflow-hidden rounded-3xl bg-[#1f0f07] shadow-inner">
                <div className="absolute inset-x-3 top-1/2 h-20 -translate-y-1/2 rounded-2xl border-4 border-[#f2c14e] bg-[#fff3e4]" />
                <div ref={fita} className="relative flex h-full flex-col items-center justify-center text-center">
                    <span className="h-16 truncate px-4 text-xl leading-[4rem] text-[#fff3e4]/40">{visor.anterior}</span>
                    <span className="h-20 max-w-full truncate px-6 text-4xl font-extrabold leading-[5rem] text-[#2b160c]">
                        {visor.atual}
                    </span>
                    <span className="h-16 truncate px-4 text-xl leading-[4rem] text-[#fff3e4]/40">{visor.proximo}</span>
                </div>
            </div>
            <p className="mt-3 text-center text-sm text-[#fff3e4]/70">{FASES[visor.fase]}</p>
        </div>
    );
}
