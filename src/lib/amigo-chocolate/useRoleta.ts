"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export interface Visor {
    anterior: string;
    atual: string;
    proximo: string;
    fase: 1 | 2 | 3;
    passo: number;
    /** duração deste passo, em milissegundos */
    duracao: number;
}

/** Quantidade de nomes exibidos em cada fase: rápida, média e desaceleração. */
export type Ritmo = [number, number, number];

function criarPassos([rapida, media, lenta]: Ritmo) {
    return [
        ...Array.from({ length: rapida }, () => ({ fase: 1 as const, duracao: 55 })),
        ...Array.from({ length: media }, () => ({ fase: 2 as const, duracao: 130 })),
        ...Array.from({ length: lenta }, (_, i) => ({
            fase: 3 as const,
            duracao: Math.round(170 + 380 * ((i + 1) / lenta) ** 2),
        })),
    ];
}

export function useRoleta() {
    const [visor, setVisor] = useState<Visor | null>(null);
    const timers = useRef(new Set<number>());

    const esperar = useCallback(
        (ms: number) =>
            new Promise<void>((resolve) => {
                const timer = window.setTimeout(() => {
                    timers.current.delete(timer);
                    resolve();
                }, ms);
                timers.current.add(timer);
            }),
        []
    );

    useEffect(() => {
        const ativos = timers.current;
        return () => ativos.forEach((t) => window.clearTimeout(t));
    }, []);

    /**
     * Passa os nomes e para em "alvo". O resultado já está definido antes:
     * a roleta é só a apresentação, por isso aqui basta Math.random.
     */
    const girar = useCallback(
        async (nomes: readonly string[], alvo: string | null, ritmo: Ritmo) => {
            const passos = criarPassos(ritmo);
            const fila: string[] = [];
            for (let i = 0; i < passos.length + 2; i++) {
                const opcoes = nomes.filter((n) => n !== fila[i - 1]);
                fila.push(opcoes[Math.floor(Math.random() * opcoes.length)]);
            }
            // o centro mostra fila[i + 1]; no último passo precisa ser o alvo
            if (alvo) {
                fila[passos.length] = alvo;
                if (fila[passos.length - 1] === alvo) fila[passos.length - 1] = nomes.find((n) => n !== alvo)!;
                if (fila[passos.length + 1] === alvo) fila[passos.length + 1] = nomes.find((n) => n !== alvo)!;
            }

            for (let i = 0; i < passos.length; i++) {
                setVisor({
                    anterior: fila[i],
                    atual: fila[i + 1],
                    proximo: fila[i + 2],
                    passo: i,
                    ...passos[i],
                });
                await esperar(passos[i].duracao);
            }
        },
        [esperar]
    );

    return { visor, girar, esperar };
}
