"use client";

import Link from "next/link";
import { useCallback, useRef, useState, type ReactNode } from "react";
import {
    CANTAROLE, DESAFIOS, EXEMPLOS_PALAVRA, MIMICA, PALAVRAS, QUEM_SOU, QUIZ, TABU,
    type ItemCategoria, type Pergunta, type QuemSou, type Tabu,
} from "@/lib/confraternizacao/dados";
import { prepararSom, tocarFim, useAtalhos, useDeck, useStored, useTimer } from "./hooks";

/* ============ peças visuais ============ */

const btn =
    "rounded-full px-6 py-3 text-lg font-semibold transition active:scale-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-300/60";
const btnPrimary = `${btn} bg-amber-400 text-[#16264a] hover:bg-amber-300`;
const btnGhost = `${btn} border border-white/25 bg-white/5 text-white hover:bg-white/15`;
const BIG = "font-[family-name:var(--font-titulo)] font-bold leading-tight text-balance";

function fmt(s: number) {
    return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

function Cronometro({
    timer, opcoes, escolha, setEscolha,
}: {
    timer: ReturnType<typeof useTimer>;
    opcoes: number[];
    escolha: number;
    setEscolha: (n: number) => void;
}) {
    const { left, total, running, start, pause, reset } = timer;
    const pct = total > 0 ? (left / total) * 100 : 0;
    const urgente = left > 0 && left <= 5;
    return (
        <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-3">
            <div
                className={`text-6xl font-bold tabular-nums md:text-7xl ${
                    left === 0 && total > 0 ? "text-red-400" : urgente ? "text-red-300" : "text-white"
                }`}
                aria-live="off"
            >
                {fmt(left || (running ? 0 : escolha))}
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div
                    className={`h-full transition-[width] duration-200 ${urgente ? "bg-red-400" : "bg-amber-400"}`}
                    style={{ width: `${total > 0 ? pct : 100}%` }}
                />
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2">
                {opcoes.map((o) => (
                    <button
                        key={o}
                        onClick={() => {
                            setEscolha(o);
                            reset(o);
                        }}
                        className={`rounded-full px-4 py-1.5 text-sm font-semibold ${
                            escolha === o ? "bg-white text-[#16264a]" : "bg-white/10 text-white hover:bg-white/20"
                        }`}
                    >
                        {o}s
                    </button>
                ))}
                {running ? (
                    <button onClick={pause} className={btnGhost}>⏸ Pausar (T)</button>
                ) : (
                    <button
                        onClick={() => {
                            prepararSom();
                            start(left > 0 ? undefined : escolha);
                        }}
                        className={btnPrimary}
                    >
                        ▶ {left > 0 && left < total ? "Continuar" : "Iniciar"} (T)
                    </button>
                )}
            </div>
        </div>
    );
}

/* ============ jogo genérico de cartas ============ */

type CardGameProps<T> = {
    items: T[];
    render: (item: T, revealed: boolean) => ReactNode;
    /** Se verdadeiro, a carta começa coberta até o organizador revelar. */
    cobrir?: boolean;
    aviso?: string;
    tempos?: number[];
    tempoPadrao?: number;
    som: boolean;
    rotuloRevelar?: string;
    inicio: string;
};

function CardGame<T>({
    items, render, cobrir = false, aviso, tempos, tempoPadrao, som, rotuloRevelar = "Revelar", inicio,
}: CardGameProps<T>) {
    const deck = useDeck(items);
    const [revealed, setRevealed] = useState(!cobrir);
    const [escolha, setEscolha] = useState(tempoPadrao ?? 30);
    const timer = useTimer(
        useCallback(() => {
            if (som) tocarFim();
        }, [som]),
    );

    const proxima = useCallback(() => {
        deck.next();
        setRevealed(!cobrir);
        timer.reset(escolha);
    }, [deck, cobrir, timer, escolha]);

    const alternarTempo = () => {
        if (!tempos) return;
        if (timer.running) timer.pause();
        else {
            prepararSom();
            timer.start(timer.left > 0 ? undefined : escolha);
        }
    };

    useAtalhos({
        n: proxima,
        r: () => cobrir && setRevealed((v) => !v),
        t: alternarTempo,
    });

    return (
        <div className="flex h-full flex-col items-center justify-between gap-6">
            <div className="flex w-full flex-1 flex-col items-center justify-center gap-6 text-center">
                {deck.current === null ? (
                    <p className={`${BIG} text-[clamp(1.8rem,4vw,3rem)] text-white/80`}>{inicio}</p>
                ) : (
                    render(deck.current, revealed)
                )}
                {aviso && deck.current !== null && !revealed && (
                    <p className="max-w-xl text-lg text-amber-200/90">{aviso}</p>
                )}
            </div>

            {tempos && deck.current !== null && (
                <Cronometro timer={timer} opcoes={tempos} escolha={escolha} setEscolha={setEscolha} />
            )}

            <div className="flex flex-wrap items-center justify-center gap-3">
                {cobrir && deck.current !== null && (
                    <button onClick={() => setRevealed((v) => !v)} className={btnGhost}>
                        {revealed ? "Esconder" : rotuloRevelar} (R)
                    </button>
                )}
                <button onClick={proxima} className={btnPrimary}>
                    {deck.current === null ? "Começar" : "Próxima"} (N)
                </button>
                {deck.current !== null && (
                    <span className="text-sm text-white/50">
                        {deck.count}/{deck.total}
                    </span>
                )}
            </div>
        </div>
    );
}

/* ============ dinâmicas ============ */

function MusicaPalavra({ som }: { som: boolean }) {
    return (
        <CardGame<string>
            items={PALAVRAS}
            som={som}
            tempos={[20, 30, 45, 60]}
            tempoPadrao={30}
            inicio="Sorteie uma palavra. A equipe canta um trecho de canto católico que a contenha."
            render={(p) => (
                <>
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">
                        Cante um trecho com a palavra
                    </p>
                    <p className={`${BIG} text-[clamp(3.5rem,14vw,10rem)] text-white`}>{p}</p>
                    {EXEMPLOS_PALAVRA[p] && (
                        <div className="max-w-3xl space-y-2 rounded-3xl bg-white/5 p-5 text-white/80">
                            <p className="text-xs font-semibold uppercase tracking-widest text-white/50">
                                Exemplos
                            </p>
                            {EXEMPLOS_PALAVRA[p].map((t) => (
                                <p key={t} className="text-lg italic md:text-xl">“{t}”</p>
                            ))}
                        </div>
                    )}
                </>
            )}
        />
    );
}

function QuemSouEu({ som }: { som: boolean }) {
    const [dicas, setDicas] = useState(0);
    return (
        <CardGame<QuemSou>
            items={QUEM_SOU}
            som={som}
            cobrir
            tempos={[60, 90, 120]}
            tempoPadrao={90}
            rotuloRevelar="Mostrar ao grupo"
            aviso="Quem vai adivinhar fica de costas para a tela. O grupo só responde sim ou não."
            inicio="Quem vai adivinhar fica de costas para a tela; o grupo vê quem é e responde às perguntas."
            render={(q, revealed) => (
                <>
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">
                        Quem sou eu? · {q.categoria}
                    </p>
                    <p
                        className={`${BIG} text-[clamp(2.5rem,9vw,7rem)] ${
                            revealed ? "text-white" : "text-white/20 blur-md select-none"
                        }`}
                    >
                        {revealed ? q.nome : "??????????"}
                    </p>
                    {revealed && (
                        <div className="w-full max-w-2xl space-y-2">
                            <button
                                onClick={() => setDicas((d) => (d >= 3 ? 0 : d + 1))}
                                className="text-sm font-semibold text-amber-300 underline underline-offset-4"
                            >
                                {dicas >= 3 ? "Esconder dicas" : `Mostrar dica ${dicas + 1} de 3`}
                            </button>
                            {q.dicas.slice(0, dicas).map((d) => (
                                <p key={d} className="rounded-2xl bg-white/10 px-5 py-3 text-lg text-white">
                                    {d}
                                </p>
                            ))}
                        </div>
                    )}
                </>
            )}
        />
    );
}

function Mimica({ som }: { som: boolean }) {
    return (
        <CardGame<ItemCategoria>
            items={MIMICA}
            som={som}
            cobrir
            tempos={[60, 90, 120]}
            tempoPadrao={60}
            rotuloRevelar="Mostrar"
            aviso="Mostre a tela só para quem vai fazer a mímica. Sem falar!"
            inicio="Quem vai fazer a mímica olha a tela sozinho; o grupo adivinha."
            render={(m, revealed) => (
                <>
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">
                        Mímica · {m.categoria}
                    </p>
                    <p
                        className={`${BIG} text-[clamp(2.5rem,9vw,7rem)] ${
                            revealed ? "text-white" : "text-white/20 blur-md select-none"
                        }`}
                    >
                        {revealed ? m.texto : "??????????"}
                    </p>
                </>
            )}
        />
    );
}

function Cantarole({ som }: { som: boolean }) {
    return (
        <CardGame<string>
            items={CANTAROLE}
            som={som}
            cobrir
            tempos={[30, 45, 60]}
            tempoPadrao={45}
            rotuloRevelar="Mostrar"
            aviso="Mostre só para quem vai cantarolar. É proibido falar a letra: só “lá-lá-lá”!"
            inicio="Uma pessoa cantarola só a melodia; o grupo descobre o canto."
            render={(t, revealed) => (
                <>
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">
                        Cantarole · sem letra
                    </p>
                    <p
                        className={`${BIG} text-[clamp(2.5rem,9vw,7rem)] ${
                            revealed ? "text-white" : "text-white/20 blur-md select-none"
                        }`}
                    >
                        {revealed ? t : "??????????"}
                    </p>
                </>
            )}
        />
    );
}

function PalavraProibida({ som }: { som: boolean }) {
    return (
        <CardGame<Tabu>
            items={TABU}
            som={som}
            cobrir
            tempos={[45, 60, 90]}
            tempoPadrao={60}
            rotuloRevelar="Mostrar"
            aviso="Mostre só para quem vai dar as dicas. Falou uma palavra proibida? Perde a rodada!"
            inicio="Faça o grupo adivinhar a palavra sem dizer as palavras proibidas."
            render={(t, revealed) => (
                <>
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">
                        Palavra proibida
                    </p>
                    <p
                        className={`${BIG} text-[clamp(2.5rem,9vw,7rem)] ${
                            revealed ? "text-white" : "text-white/20 blur-md select-none"
                        }`}
                    >
                        {revealed ? t.alvo : "??????????"}
                    </p>
                    {revealed && (
                        <div className="flex flex-wrap justify-center gap-3">
                            {t.proibidas.map((p) => (
                                <span
                                    key={p}
                                    className="rounded-full bg-red-500/80 px-5 py-2 text-xl font-semibold text-white line-through decoration-2"
                                >
                                    {p}
                                </span>
                            ))}
                        </div>
                    )}
                </>
            )}
        />
    );
}

function Desafios({ som }: { som: boolean }) {
    return (
        <CardGame<string>
            items={DESAFIOS}
            som={som}
            inicio="Sorteie um desafio para o grupo cumprir, todos juntos."
            render={(d) => (
                <>
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">
                        Desafio
                    </p>
                    <p className={`${BIG} max-w-4xl text-[clamp(2rem,5.5vw,4rem)] text-white`}>{d}</p>
                </>
            )}
        />
    );
}

function Quiz({ som }: { som: boolean }) {
    const deck = useDeck<Pergunta>(QUIZ);
    const [revelada, setRevelada] = useState(false);
    const [escolha, setEscolha] = useState(20);
    const timer = useTimer(
        useCallback(() => {
            if (som) tocarFim();
        }, [som]),
    );
    const proxima = useCallback(() => {
        deck.next();
        setRevelada(false);
        timer.reset(escolha);
    }, [deck, timer, escolha]);

    useAtalhos({
        n: proxima,
        r: () => setRevelada((v) => !v),
        t: () => {
            if (timer.running) timer.pause();
            else {
                prepararSom();
                timer.start(timer.left > 0 ? undefined : escolha);
            }
        },
    });

    const q = deck.current;
    return (
        <div className="flex h-full flex-col items-center justify-between gap-6">
            <div className="flex w-full flex-1 flex-col items-center justify-center gap-6 text-center">
                {q === null ? (
                    <p className={`${BIG} text-[clamp(1.8rem,4vw,3rem)] text-white/80`}>
                        Quiz de conhecimentos católicos. As equipes respondem em voz alta.
                    </p>
                ) : (
                    <>
                        <p className={`${BIG} max-w-4xl text-[clamp(1.8rem,4.5vw,3.5rem)] text-white`}>
                            {q.pergunta}
                        </p>
                        <div className="grid w-full max-w-4xl gap-3 sm:grid-cols-2">
                            {q.opcoes.map((o, i) => {
                                const certa = revelada && i === q.certa;
                                const errada = revelada && i !== q.certa;
                                return (
                                    <div
                                        key={o}
                                        className={`rounded-2xl border px-5 py-4 text-left text-xl font-semibold md:text-2xl ${
                                            certa
                                                ? "border-green-400 bg-green-500/30 text-white"
                                                : errada
                                                  ? "border-white/10 bg-white/5 text-white/30"
                                                  : "border-white/20 bg-white/10 text-white"
                                        }`}
                                    >
                                        <span className="mr-3 text-amber-300">
                                            {q.opcoes.length === 2 ? "" : `${"ABCD"[i]})`}
                                        </span>
                                        {o}
                                    </div>
                                );
                            })}
                        </div>
                        {revelada && q.nota && <p className="max-w-3xl text-lg text-white/80">{q.nota}</p>}
                    </>
                )}
            </div>

            {q !== null && (
                <Cronometro timer={timer} opcoes={[10, 20, 30]} escolha={escolha} setEscolha={setEscolha} />
            )}

            <div className="flex flex-wrap items-center justify-center gap-3">
                {q !== null && (
                    <button onClick={() => setRevelada((v) => !v)} className={btnGhost}>
                        {revelada ? "Esconder resposta" : "Revelar resposta"} (R)
                    </button>
                )}
                <button onClick={proxima} className={btnPrimary}>
                    {q === null ? "Começar" : "Próxima"} (N)
                </button>
                {q !== null && (
                    <span className="text-sm text-white/50">
                        {deck.count}/{deck.total}
                    </span>
                )}
            </div>
        </div>
    );
}

function Sorteios() {
    const [texto, setTexto] = useStored<string>("jsm-conf-nomes", "");
    const [destaque, setDestaque] = useState<string | null>(null);
    const [girando, setGirando] = useState(false);
    const [grupos, setGrupos] = useState<string[][]>([]);
    const [nEquipes, setNEquipes] = useState(2);
    const [semRepetir, setSemRepetir] = useState(true);
    const jaSaiu = useRef<Set<string>>(new Set());
    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const nomes = texto.split("\n").map((n) => n.trim()).filter(Boolean);

    const sortear = () => {
        if (girando) return;
        let pool = semRepetir ? nomes.filter((n) => !jaSaiu.current.has(n)) : nomes;
        if (pool.length === 0 && nomes.length > 0) {
            jaSaiu.current.clear();
            pool = nomes;
        }
        if (pool.length === 0) return;
        const escolhido = pool[Math.floor(Math.random() * pool.length)];
        setGirando(true);
        const inicio = Date.now();
        timerRef.current = setInterval(() => {
            setDestaque(nomes[Math.floor(Math.random() * nomes.length)]);
            if (Date.now() - inicio > 2000) {
                if (timerRef.current) clearInterval(timerRef.current);
                setDestaque(escolhido);
                jaSaiu.current.add(escolhido);
                setGirando(false);
            }
        }, 90);
    };

    const dividir = () => {
        const a = [...nomes];
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        const g: string[][] = Array.from({ length: nEquipes }, () => []);
        a.forEach((n, i) => g[i % nEquipes].push(n));
        setGrupos(g);
    };

    useAtalhos({ n: sortear });

    return (
        <div className="grid h-full gap-6 lg:grid-cols-[320px_1fr]">
            <div className="space-y-3">
                <label htmlFor="nomes" className="block text-sm font-semibold uppercase tracking-widest text-amber-300">
                    Participantes (um por linha)
                </label>
                <textarea
                    id="nomes"
                    value={texto}
                    onChange={(e) => {
                        setTexto(e.target.value);
                        jaSaiu.current.clear();
                    }}
                    rows={12}
                    placeholder={"Maria\nJoão\nAna..."}
                    className="w-full rounded-2xl border border-white/20 bg-white/10 p-4 text-lg text-white placeholder:text-white/30 focus:border-amber-300 focus:outline-none"
                />
                <p className="text-sm text-white/60">{nomes.length} pessoa(s) · salvo neste navegador</p>
            </div>

            <div className="flex flex-col items-center justify-center gap-6 text-center">
                <p
                    className={`${BIG} min-h-[1.2em] text-[clamp(3rem,11vw,8rem)] ${
                        girando ? "text-white/60" : "text-white"
                    }`}
                >
                    {destaque ?? "🎲"}
                </p>
                <label className="flex items-center gap-2 text-white/80">
                    <input
                        type="checkbox"
                        checked={semRepetir}
                        onChange={(e) => setSemRepetir(e.target.checked)}
                        className="h-5 w-5 accent-amber-400"
                    />
                    Não repetir quem já foi sorteado
                </label>
                <button onClick={sortear} disabled={girando || nomes.length === 0} className={`${btnPrimary} disabled:opacity-40`}>
                    Sortear uma pessoa (N)
                </button>

                <div className="mt-4 w-full max-w-3xl space-y-4 rounded-3xl bg-white/5 p-5">
                    <div className="flex flex-wrap items-center justify-center gap-3">
                        <span className="text-white/80">Dividir em</span>
                        <select
                            value={nEquipes}
                            onChange={(e) => setNEquipes(Number(e.target.value))}
                            className="rounded-full bg-white/10 px-4 py-2 text-white"
                        >
                            {[2, 3, 4, 5, 6].map((n) => (
                                <option key={n} value={n} className="text-black">{n}</option>
                            ))}
                        </select>
                        <span className="text-white/80">equipes</span>
                        <button onClick={dividir} disabled={nomes.length < nEquipes} className={`${btnGhost} disabled:opacity-40`}>
                            Dividir
                        </button>
                    </div>
                    {grupos.length > 0 && (
                        <div className="grid gap-3 text-left sm:grid-cols-2 lg:grid-cols-3">
                            {grupos.map((g, i) => (
                                <div key={i} className="rounded-2xl bg-white/10 p-4">
                                    <p className="mb-2 font-bold text-amber-300">Equipe {i + 1}</p>
                                    <ul className="space-y-0.5 text-white">
                                        {g.map((n) => <li key={n}>{n}</li>)}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

/* ============ placar ============ */

type Equipe = { nome: string; pontos: number };

function Placar() {
    const [equipes, setEquipes] = useStored<Equipe[]>("jsm-conf-placar", [
        { nome: "Equipe 1", pontos: 0 },
        { nome: "Equipe 2", pontos: 0 },
    ]);
    const mudar = (i: number, d: number) =>
        setEquipes(equipes.map((e, k) => (k === i ? { ...e, pontos: Math.max(0, e.pontos + d) } : e)));
    const lider = Math.max(...equipes.map((e) => e.pontos));

    return (
        <div className="flex items-stretch gap-2 overflow-x-auto border-t border-white/10 bg-black/30 px-3 py-2 md:px-6">
            {equipes.map((e, i) => (
                <div
                    key={i}
                    className={`flex min-w-[200px] flex-1 items-center gap-2 rounded-2xl px-3 py-2 ${
                        e.pontos > 0 && e.pontos === lider ? "bg-amber-400/20 ring-1 ring-amber-300" : "bg-white/5"
                    }`}
                >
                    <input
                        value={e.nome}
                        onChange={(ev) => setEquipes(equipes.map((x, k) => (k === i ? { ...x, nome: ev.target.value } : x)))}
                        aria-label={`Nome da equipe ${i + 1}`}
                        className="w-full min-w-0 bg-transparent text-base font-semibold text-white focus:outline-none"
                    />
                    <button onClick={() => mudar(i, -1)} aria-label="Menos um ponto" className="h-9 w-9 shrink-0 rounded-full bg-white/10 text-xl text-white hover:bg-white/20">−</button>
                    <span className="w-10 text-center text-3xl font-bold tabular-nums text-amber-300">{e.pontos}</span>
                    <button onClick={() => mudar(i, 1)} aria-label="Mais um ponto" className="h-9 w-9 shrink-0 rounded-full bg-amber-400 text-xl font-bold text-[#16264a] hover:bg-amber-300">+</button>
                </div>
            ))}
            <div className="flex shrink-0 items-center gap-1">
                {equipes.length < 6 && (
                    <button
                        onClick={() => setEquipes([...equipes, { nome: `Equipe ${equipes.length + 1}`, pontos: 0 }])}
                        className="rounded-full bg-white/10 px-3 py-2 text-sm text-white hover:bg-white/20"
                    >
                        + equipe
                    </button>
                )}
                {equipes.length > 2 && (
                    <button
                        onClick={() => setEquipes(equipes.slice(0, -1))}
                        className="rounded-full bg-white/10 px-3 py-2 text-sm text-white hover:bg-white/20"
                    >
                        − equipe
                    </button>
                )}
                <button
                    onClick={() => {
                        if (window.confirm("Zerar todos os pontos?")) setEquipes(equipes.map((e) => ({ ...e, pontos: 0 })));
                    }}
                    className="rounded-full bg-white/10 px-3 py-2 text-sm text-white hover:bg-white/20"
                >
                    Zerar
                </button>
            </div>
        </div>
    );
}

/* ============ painel ============ */

const ABAS = [
    { id: "musica", rotulo: "🎵 Música com a palavra" },
    { id: "quem", rotulo: "🙈 Quem sou eu?" },
    { id: "mimica", rotulo: "🎭 Mímica" },
    { id: "cantarole", rotulo: "🎤 Cantarole" },
    { id: "tabu", rotulo: "🤐 Palavra proibida" },
    { id: "quiz", rotulo: "❓ Quiz" },
    { id: "desafios", rotulo: "🔥 Desafios" },
    { id: "sorteios", rotulo: "🎲 Sorteios" },
] as const;
type AbaId = (typeof ABAS)[number]["id"];

export default function Painel() {
    const [aba, setAba] = useState<AbaId>("musica");
    const [som, setSom] = useState(true);

    const telaCheia = () => {
        try {
            if (document.fullscreenElement) void document.exitFullscreen();
            else void document.documentElement.requestFullscreen();
        } catch {
            /* sem suporte */
        }
    };
    useAtalhos({ f: telaCheia });

    return (
        <div className="fixed inset-0 z-[100] flex flex-col bg-[radial-gradient(ellipse_at_top,#1f3770_0%,#0f1b38_60%,#0a1226_100%)] text-white">
            <header className="flex items-center gap-3 border-b border-white/10 px-3 py-2 md:px-6">
                <Link href="/" className="shrink-0 text-sm text-white/60 hover:text-amber-300">
                    ← Sair
                </Link>
                <h1 className="hidden shrink-0 font-[family-name:var(--font-titulo)] text-xl font-bold md:block">
                    Confraternização JSM
                </h1>
                <nav aria-label="Dinâmicas" className="flex flex-1 gap-1.5 overflow-x-auto py-1">
                    {ABAS.map((a) => (
                        <button
                            key={a.id}
                            onClick={() => setAba(a.id)}
                            aria-current={aba === a.id ? "page" : undefined}
                            className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
                                aba === a.id ? "bg-amber-400 text-[#16264a]" : "bg-white/10 text-white hover:bg-white/20"
                            }`}
                        >
                            {a.rotulo}
                        </button>
                    ))}
                </nav>
                <button
                    onClick={() => {
                        prepararSom();
                        setSom((s) => !s);
                    }}
                    aria-label={som ? "Desligar som" : "Ligar som"}
                    className="shrink-0 rounded-full bg-white/10 px-3 py-2 text-sm hover:bg-white/20"
                >
                    {som ? "🔊" : "🔇"}
                </button>
                <button onClick={telaCheia} className="shrink-0 rounded-full bg-white/10 px-3 py-2 text-sm hover:bg-white/20">
                    ⛶ Tela cheia (F)
                </button>
            </header>

            <main className="flex-1 overflow-y-auto px-4 py-6 md:px-10">
                <div className="mx-auto h-full min-h-[460px] max-w-6xl">
                    {aba === "musica" && <MusicaPalavra som={som} />}
                    {aba === "quem" && <QuemSouEu som={som} />}
                    {aba === "mimica" && <Mimica som={som} />}
                    {aba === "cantarole" && <Cantarole som={som} />}
                    {aba === "tabu" && <PalavraProibida som={som} />}
                    {aba === "quiz" && <Quiz som={som} />}
                    {aba === "desafios" && <Desafios som={som} />}
                    {aba === "sorteios" && <Sorteios />}
                </div>
            </main>

            <Placar />
        </div>
    );
}
