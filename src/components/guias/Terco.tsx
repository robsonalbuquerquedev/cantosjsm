"use client";

import { useEffect, useState } from "react";
import { formatDate, isoDate, todayInBrazil } from "@/lib/liturgia";
import { MYSTERY_KEYS, MYSTERY_SETS, PRAYERS, STEPS, mysteryKeyOf, type MysteryKey } from "@/lib/rosario";

const title = "font-[family-name:var(--font-titulo)]";
const storageKey = "cantosjsm-terco";

/** A página é gerada no servidor; no navegador, o dia é conferido novamente. */
function useTodayKey(initial: MysteryKey) {
    const [key, setKey] = useState(initial);
    useEffect(() => setKey(mysteryKeyOf(todayInBrazil())), []);
    return key;
}

export function TodayLine({ initialToday, initialWeekday }: { initialToday: MysteryKey; initialWeekday: string }) {
    const today = useTodayKey(initialToday);
    const [weekday, setWeekday] = useState(initialWeekday);
    useEffect(() => setWeekday(formatDate(todayInBrazil(), { weekday: "long" })), []);

    return (
        <p className="mt-3 max-w-xl text-amber-200">
            Hoje, {weekday}: Mistérios {MYSTERY_SETS[today].name}.
        </p>
    );
}

export function MysteryCards({ initialToday }: { initialToday: MysteryKey }) {
    const today = useTodayKey(initialToday);

    return (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
            {MYSTERY_KEYS.map((key) => {
                const set = MYSTERY_SETS[key];
                const isToday = key === today;

                return (
                    <article
                        key={key}
                        className={`rounded-3xl border p-6 ${isToday ? "border-amber-400 bg-amber-50" : "border-gray-200 bg-white"}`}
                    >
                        <h3 className={`${title} text-2xl font-bold text-gray-900`}>
                            Mistérios {set.name} ({set.theme})
                        </h3>
                        <p className="mt-1 text-sm text-gray-600">
                            {set.days}
                            {isToday && (
                                <span className="ml-2 rounded-full bg-amber-400 px-2.5 py-0.5 font-semibold text-gray-900">
                                    Hoje
                                </span>
                            )}
                        </p>
                        <ol className="mt-4 list-decimal space-y-1.5 pl-5 text-gray-800 marker:font-semibold marker:text-amber-700">
                            {set.list.map((mystery) => (
                                <li key={mystery}>{mystery}</li>
                            ))}
                        </ol>
                    </article>
                );
            })}
        </div>
    );
}

export function PrayNow({ initialToday }: { initialToday: MysteryKey }) {
    const today = useTodayKey(initialToday);
    const [chosen, setChosen] = useState<MysteryKey | null>(null);
    const [index, setIndex] = useState(0);
    const current = chosen ?? today;

    // Retoma de onde a pessoa parou, se foi hoje.
    useEffect(() => {
        try {
            const saved = JSON.parse(localStorage.getItem(storageKey) ?? "null");
            if (saved?.day !== isoDate(todayInBrazil())) return;
            if (MYSTERY_KEYS.includes(saved.set)) setChosen(saved.set);
            if (Number.isInteger(saved.index) && saved.index >= 0 && saved.index <= STEPS.length) setIndex(saved.index);
        } catch {
            // sem armazenamento no navegador: o terço começa do início
        }
    }, []);

    function go(nextIndex: number, set: MysteryKey = current) {
        setIndex(nextIndex);
        setChosen(set);
        try {
            localStorage.setItem(storageKey, JSON.stringify({ day: isoDate(todayInBrazil()), set, index: nextIndex }));
        } catch {
            // guardar o lugar é apenas uma comodidade
        }
    }

    const done = index >= STEPS.length;
    const step = STEPS[Math.min(index, STEPS.length - 1)];
    const prayer = PRAYERS[step.prayer];
    const inDecade = step.decade >= 1 && step.decade <= 5;
    const smallBeads = step.decade === 0 ? 3 : 10;
    // O Glória fecha o grupo: todas as contas aparecem rezadas.
    const bead = step.bead ?? (step.prayer === "gloria" ? smallBeads + 1 : -1);
    const count = step.prayer === "aveMaria" ? `, ${step.bead} de ${smallBeads}` : "";

    return (
        <section id="rezar-agora" aria-labelledby="titulo-rezar-agora" className="scroll-mt-20">
            <h2 id="titulo-rezar-agora" className={`${title} text-3xl font-bold text-gray-900 md:text-4xl`}>
                Reze agora, conta por conta
            </h2>
            <p className="mt-2 max-w-2xl text-gray-700">
                Escolha os mistérios e avance a cada oração. Seu lugar fica guardado neste aparelho até o fim do dia.
            </p>

            <div role="group" aria-label="Mistérios" className="mt-5 flex flex-wrap gap-2">
                {MYSTERY_KEYS.map((key) => (
                    <button
                        key={key}
                        type="button"
                        aria-pressed={key === current}
                        onClick={() => go(done ? 0 : index, key)}
                        className="cursor-pointer rounded-full border border-gray-300 bg-white px-4 py-2 font-semibold text-gray-800 transition-colors hover:border-amber-500 aria-pressed:border-amber-400 aria-pressed:bg-amber-400 aria-pressed:text-gray-900"
                    >
                        {MYSTERY_SETS[key].name}
                        {key === today && <span className="font-normal"> (hoje)</span>}
                    </button>
                ))}
            </div>

            <div className="mt-4 rounded-3xl bg-[#16264a] p-5 text-white md:p-10">
                {done ? (
                    <div aria-live="polite">
                        <h3 className={`${title} text-3xl font-bold`}>Terço concluído</h3>
                        <p className="mt-4 text-white/80">Se desejar, reze também a oração a São Miguel Arcanjo:</p>
                        <p className="mt-3 max-w-2xl text-lg leading-relaxed">{PRAYERS.saoMiguel.text}</p>
                        <button
                            type="button"
                            onClick={() => go(0)}
                            className="mt-8 cursor-pointer rounded-xl bg-amber-400 px-6 py-3 font-semibold text-gray-900 hover:bg-amber-300"
                        >
                            Rezar novamente
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="flex items-center justify-between gap-4 text-sm text-white/75">
                            <span>
                                Oração {index + 1} de {STEPS.length}
                            </span>
                            {index > 0 && (
                                <button type="button" onClick={() => go(0)} className="cursor-pointer underline underline-offset-4 hover:text-white">
                                    Recomeçar
                                </button>
                            )}
                        </div>
                        <div aria-hidden="true" className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/15">
                            <div className="h-full rounded-full bg-amber-300" style={{ width: `${(index / STEPS.length) * 100}%` }} />
                        </div>

                        {/* as contas do grupo atual */}
                        <div aria-hidden="true" className="mt-6 flex h-7 items-center gap-1.5 md:gap-3">
                            {step.decade < 6 &&
                                Array.from({ length: smallBeads + 1 }, (_, i) => (
                                    <span
                                        key={i}
                                        className={`shrink-0 rounded-full ${i === 0 ? "mr-1 h-5 w-5 md:h-7 md:w-7" : "h-3.5 w-3.5 md:h-5 md:w-5"} ${
                                            i === bead
                                                ? "bg-amber-300 ring-2 ring-white ring-offset-2 ring-offset-[#16264a]"
                                                : i < bead
                                                  ? "bg-amber-300"
                                                  : "bg-white/20"
                                        }`}
                                    />
                                ))}
                        </div>

                        <div aria-live="polite" className="mt-6 min-h-[17rem] md:min-h-[12rem]">
                            <p className="text-amber-200">
                                {inDecade
                                    ? `${step.decade}º mistério: ${MYSTERY_SETS[current].list[step.decade - 1]}`
                                    : step.decade === 0
                                      ? "Orações iniciais"
                                      : "Encerramento"}
                            </p>
                            <h3 className={`${title} mt-1 text-3xl font-bold`}>
                                {prayer.name}
                                {count}
                            </h3>
                            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-white/90">{prayer.text}</p>
                        </div>

                        <div className="mt-6 flex gap-3">
                            <button
                                type="button"
                                onClick={() => go(index - 1)}
                                disabled={index === 0}
                                className="cursor-pointer rounded-xl border border-white/40 px-5 py-3 font-semibold hover:bg-white/10 disabled:cursor-default disabled:opacity-40"
                            >
                                Voltar
                            </button>
                            <button
                                type="button"
                                onClick={() => go(index + 1)}
                                className="flex-1 cursor-pointer rounded-xl bg-amber-400 px-6 py-3 font-semibold text-gray-900 hover:bg-amber-300 sm:flex-none sm:px-12"
                            >
                                {index === STEPS.length - 1 ? "Concluir o terço" : "Próxima oração"}
                            </button>
                        </div>
                    </>
                )}
            </div>
        </section>
    );
}
