"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink, Music, Search } from "lucide-react";
import { SEASONS } from "@/lib/liturgia";
import type { LiturgicalSeason, Song, SongCategory } from "@/types/song";

interface SongListProps {
    category: SongCategory;
    liturgicalSeason?: LiturgicalSeason;
    title: string;
}

type Status = "loading" | "error" | "ready";

const display = "font-[family-name:var(--font-titulo)]";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600";
const normalize = (value: string) => value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

export default function SongList({ category, liturgicalSeason, title }: SongListProps) {
    const [songs, setSongs] = useState<Song[]>([]);
    const [status, setStatus] = useState<Status>("loading");
    const [reload, setReload] = useState(0);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [searchTerm, setSearchTerm] = useState("");
    // null até medir a tela: evita mostrar a letra em texto por um instante no celular.
    const [isLandscape, setIsLandscape] = useState<boolean | null>(null);

    const reduceMotion = useReducedMotion();
    const cardRef = useRef<HTMLDivElement>(null);
    const searchId = useId();
    const jumpId = useId();
    const headingId = useId();

    // Título sem o emoji do início (ex.: "📣 Aclamação ao Evangelho").
    const cleanTitle = title.replace(/^[^\p{L}\p{N}]+/u, "");
    const seasonText = liturgicalSeason ? ` ${SEASONS[liturgicalSeason].inSeason}` : "";

    useEffect(() => {
        const detect = () => setIsLandscape(window.innerWidth > window.innerHeight);
        detect();
        window.addEventListener("resize", detect);
        return () => window.removeEventListener("resize", detect);
    }, []);

    useEffect(() => {
        const controller = new AbortController();
        setStatus("loading");

        async function fetchSongs() {
            try {
                const res = await fetch("/api/songs", { signal: controller.signal });
                if (!res.ok) throw new Error(String(res.status));
                const data: Song[] = await res.json();

                const filtered = data
                    .filter((song) => {
                        const matchesCategory = song.categories?.includes(category);
                        const matchesSeason = !liturgicalSeason || song.liturgicalSeasons?.includes(liturgicalSeason);
                        return matchesCategory && matchesSeason;
                    })
                    .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));

                setSongs(filtered);
                setCurrentIndex(0);
                setStatus("ready");
            } catch (error) {
                if ((error as Error).name !== "AbortError") setStatus("error");
            }
        }

        fetchSongs();
        return () => controller.abort();
    }, [category, liturgicalSeason, reload]);

    const filteredSongs = useMemo(() => {
        const q = normalize(searchTerm.trim());
        return q ? songs.filter((song) => normalize(song.name).includes(q)) : songs;
    }, [songs, searchTerm]);

    const index = Math.min(currentIndex, Math.max(filteredSongs.length - 1, 0));
    const currentSong = filteredSongs[index];

    // Ao trocar de canto, volta ao início dele: no celular a letra em imagem é longa.
    const go = (next: number) => {
        setCurrentIndex(next);
        cardRef.current?.scrollIntoView({ block: "start", behavior: reduceMotion ? "auto" : "smooth" });
    };

    const navButton = (enabled: boolean) =>
        `inline-flex items-center gap-2 rounded-full px-5 py-3 font-semibold transition-colors ${focus} ${
            enabled ? "bg-amber-400 text-gray-900 hover:bg-amber-300" : "cursor-not-allowed bg-gray-200 text-gray-500"
        }`;

    return (
        <section aria-labelledby={headingId} className="mx-auto w-full max-w-3xl">
            <h2 id={headingId} className={`${display} text-3xl font-bold text-gray-900 md:text-4xl`}>
                Cantos disponíveis
            </h2>
            {status === "ready" && songs.length > 0 && (
                <p className="mt-2 text-gray-700">
                    {songs.length} {songs.length === 1 ? "canto" : "cantos"} para {cleanTitle.toLowerCase()}
                    {seasonText}.
                </p>
            )}

            {status === "loading" && (
                <p role="status" className="mt-6 rounded-3xl border border-gray-200 bg-white p-8 text-center text-gray-700">
                    Carregando cantos…
                </p>
            )}

            {status === "error" && (
                <div role="alert" className="mt-6 rounded-3xl border border-red-200 bg-red-50 p-8 text-center">
                    <p className="text-lg text-red-900">Não foi possível carregar os cantos agora.</p>
                    <button
                        type="button"
                        onClick={() => setReload((n) => n + 1)}
                        className={`mt-4 rounded-full bg-amber-400 px-5 py-2 font-semibold text-gray-900 hover:bg-amber-300 ${focus}`}
                    >
                        Tentar de novo
                    </button>
                </div>
            )}

            {status === "ready" && songs.length === 0 && (
                <p className="mt-6 rounded-3xl border border-gray-200 bg-white p-8 text-center text-lg text-gray-800">
                    Ainda não há cantos nesta lista. Volte em breve.
                </p>
            )}

            {status === "ready" && songs.length > 0 && (
                <>
                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                        <div>
                            <label htmlFor={searchId} className="mb-1 block text-sm font-semibold text-gray-800">
                                Buscar canto
                            </label>
                            <div className="relative">
                                <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                                <input
                                    id={searchId}
                                    type="search"
                                    placeholder="Digite o nome"
                                    value={searchTerm}
                                    onChange={(e) => {
                                        setSearchTerm(e.target.value);
                                        setCurrentIndex(0);
                                    }}
                                    className={`w-full rounded-2xl border border-gray-300 bg-white py-3 pl-10 pr-4 text-base text-gray-900 placeholder:text-gray-500 ${focus}`}
                                />
                            </div>
                        </div>
                        {filteredSongs.length > 1 && (
                            <div>
                                <label htmlFor={jumpId} className="mb-1 block text-sm font-semibold text-gray-800">
                                    Ir para o canto
                                </label>
                                <select
                                    id={jumpId}
                                    value={index}
                                    onChange={(e) => go(Number(e.target.value))}
                                    className={`w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-base text-gray-900 ${focus}`}
                                >
                                    {filteredSongs.map((song, i) => (
                                        <option key={song.id} value={i}>
                                            {song.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        )}
                    </div>

                    {filteredSongs.length === 0 ? (
                        <div className="mt-6 rounded-3xl border border-gray-200 bg-white p-8 text-center">
                            <p className="text-lg text-gray-800">Nenhum canto encontrado para “{searchTerm}”.</p>
                            <button
                                type="button"
                                onClick={() => setSearchTerm("")}
                                className={`mt-4 rounded-full bg-amber-400 px-5 py-2 font-semibold text-gray-900 hover:bg-amber-300 ${focus}`}
                            >
                                Limpar busca
                            </button>
                        </div>
                    ) : (
                        <div ref={cardRef} className="mt-6 scroll-mt-20">
                            {isLandscape === null ? (
                                <div className="h-64 rounded-3xl border border-gray-200 bg-white" aria-hidden="true" />
                            ) : (
                                <AnimatePresence mode="wait">
                                    <motion.article
                                        key={currentSong.id}
                                        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
                                        transition={{ duration: reduceMotion ? 0 : 0.25 }}
                                        className="space-y-5 rounded-3xl border border-gray-200 bg-white p-5 md:p-8"
                                    >
                                        <header>
                                            <h3 className={`${display} text-3xl font-bold leading-tight text-gray-900 md:text-4xl`}>
                                                {currentSong.name}
                                            </h3>
                                            {currentSong.description && (
                                                <p className="mt-2 italic text-gray-700">{currentSong.description}</p>
                                            )}
                                            {currentSong.key && (
                                                <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-900">
                                                    <Music aria-hidden="true" size={16} />
                                                    Tom: {currentSong.key}
                                                </p>
                                            )}
                                        </header>

                                        {isLandscape ? (
                                            <pre className="overflow-x-auto whitespace-pre-wrap font-mono text-base leading-relaxed text-gray-800 md:text-lg">
                                                {currentSong.lyrics}
                                            </pre>
                                        ) : (
                                            <>
                                                <p className="text-sm text-gray-700">
                                                    A letra abaixo é uma imagem feita pelo próprio site, com apenas o trecho permitido pela legislação.
                                                </p>
                                                <Image
                                                    src={`/letras/${currentSong.id}.png`}
                                                    alt={`Letra da música ${currentSong.name}`}
                                                    width={1200}
                                                    height={2000}
                                                    quality={95}
                                                    sizes="(max-width: 768px) 100vw, 768px"
                                                    className="h-auto w-full rounded-2xl border border-gray-200"
                                                />
                                            </>
                                        )}

                                        {currentSong.copyright && <p className="text-sm italic text-gray-600">{currentSong.copyright}</p>}

                                        {currentSong.fullLyricsUrl && (
                                            <div>
                                                <a
                                                    href={currentSong.fullLyricsUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className={`inline-flex w-full items-center justify-center gap-2 rounded-full bg-amber-400 px-5 py-3 font-semibold text-gray-900 transition-colors hover:bg-amber-300 sm:w-auto ${focus}`}
                                                >
                                                    Ver letra completa
                                                    <ExternalLink aria-hidden="true" size={16} />
                                                    <span className="sr-only">(abre em outra aba)</span>
                                                </a>
                                                {!currentSong.isPublicDomain && (
                                                    <p className="mt-2 text-sm text-gray-600">
                                                        Exibimos só o trecho permitido da obra, conforme a legislação. A letra completa está no link.
                                                    </p>
                                                )}
                                            </div>
                                        )}
                                    </motion.article>
                                </AnimatePresence>
                            )}

                            <nav aria-label="Trocar de canto" className="mt-6 flex items-center justify-between gap-3">
                                <button type="button" onClick={() => go(index - 1)} disabled={index === 0} className={navButton(index > 0)}>
                                    <ChevronLeft aria-hidden="true" size={18} />
                                    Anterior
                                </button>
                                <span aria-live="polite" className="font-semibold text-gray-800">
                                    {index + 1} de {filteredSongs.length}
                                </span>
                                <button
                                    type="button"
                                    onClick={() => go(index + 1)}
                                    disabled={index === filteredSongs.length - 1}
                                    className={navButton(index < filteredSongs.length - 1)}
                                >
                                    Próxima
                                    <ChevronRight aria-hidden="true" size={18} />
                                </button>
                            </nav>
                        </div>
                    )}
                </>
            )}
        </section>
    );
}
