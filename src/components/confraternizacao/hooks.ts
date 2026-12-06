"use client";

import { useCallback, useEffect, useRef, useState } from "react";

function shuffle(n: number): number[] {
    const a = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

/** Sorteia sem repetir até esgotar a lista; depois embaralha de novo. */
export function useDeck<T>(items: T[]) {
    const order = useRef<number[]>([]);
    const pos = useRef(-1);
    const [current, setCurrent] = useState<T | null>(null);
    const [count, setCount] = useState(0);

    const next = useCallback(() => {
        if (pos.current + 1 >= order.current.length) {
            order.current = shuffle(items.length);
            pos.current = -1;
        }
        pos.current += 1;
        setCurrent(items[order.current[pos.current]]);
        setCount(pos.current + 1);
    }, [items]);

    return { current, next, count, total: items.length };
}

type WebAudioWindow = Window & {
    AudioContext?: typeof AudioContext;
    webkitAudioContext?: typeof AudioContext;
};
let audioCtx: AudioContext | null = null;

/** Deve ser chamada dentro de um clique para o navegador liberar o som. */
export function prepararSom() {
    try {
        if (!audioCtx) {
            const w = window as WebAudioWindow;
            const AC = w.AudioContext ?? w.webkitAudioContext;
            if (AC) audioCtx = new AC();
        }
        void audioCtx?.resume();
    } catch {
        /* sem som */
    }
}

export function tocarFim() {
    try {
        if (!audioCtx) return;
        const ctx = audioCtx;
        [0, 0.28, 0.56].forEach((delay, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = "sine";
            osc.frequency.value = i === 2 ? 988 : 784;
            gain.gain.setValueAtTime(0.0001, ctx.currentTime + delay);
            gain.gain.exponentialRampToValueAtTime(0.35, ctx.currentTime + delay + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + delay + 0.25);
            osc.connect(gain).connect(ctx.destination);
            osc.start(ctx.currentTime + delay);
            osc.stop(ctx.currentTime + delay + 0.3);
        });
    } catch {
        /* sem som */
    }
}

export function useTimer(onEnd: () => void) {
    const [left, setLeft] = useState(0);
    const [total, setTotal] = useState(0);
    const [running, setRunning] = useState(false);
    const endAt = useRef(0);
    const cb = useRef(onEnd);

    useEffect(() => {
        cb.current = onEnd;
    }, [onEnd]);

    useEffect(() => {
        if (!running) return;
        const id = setInterval(() => {
            const rest = Math.max(0, Math.ceil((endAt.current - Date.now()) / 1000));
            setLeft(rest);
            if (rest <= 0) {
                setRunning(false);
                cb.current();
            }
        }, 200);
        return () => clearInterval(id);
    }, [running]);

    const start = useCallback(
        (secs?: number) => {
            const s = secs ?? (left > 0 ? left : total);
            if (s <= 0) return;
            if (secs !== undefined) setTotal(secs);
            endAt.current = Date.now() + s * 1000;
            setLeft(s);
            setRunning(true);
        },
        [left, total],
    );
    const pause = useCallback(() => setRunning(false), []);
    const reset = useCallback((secs: number) => {
        setRunning(false);
        setTotal(secs);
        setLeft(secs);
    }, []);

    return { left, total, running, start, pause, reset };
}

export function useStored<T>(key: string, initial: T) {
    const [value, setValue] = useState<T>(() => {
        try {
            const raw = localStorage.getItem(key);
            return raw ? (JSON.parse(raw) as T) : initial;
        } catch {
            return initial;
        }
    });
    const set = useCallback(
        (v: T) => {
            setValue(v);
            try {
                localStorage.setItem(key, JSON.stringify(v));
            } catch {
                /* ignora */
            }
        },
        [key],
    );
    return [value, set] as const;
}

/** Atalhos de teclado do organizador (ignorados ao digitar em campos). */
export function useAtalhos(mapa: Record<string, () => void>) {
    const ref = useRef(mapa);
    useEffect(() => {
        ref.current = mapa;
    });
    useEffect(() => {
        const h = (e: KeyboardEvent) => {
            const t = e.target as HTMLElement | null;
            if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
            if (e.ctrlKey || e.metaKey || e.altKey) return;
            const fn = ref.current[e.key.toLowerCase()];
            if (fn) {
                e.preventDefault();
                fn();
            }
        };
        window.addEventListener("keydown", h);
        return () => window.removeEventListener("keydown", h);
    }, []);
}
