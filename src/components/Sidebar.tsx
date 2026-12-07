"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, X } from "lucide-react";
import { SEASONS, currentSegment, todayInBrazil, type SeasonKey } from "@/lib/liturgia";

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

const seasonOrder: SeasonKey[] = ["advento", "natal", "tempo-comum", "quaresma", "pascoa"];

/** Partes na ordem em que acontecem na Missa. */
const rites = [
    {
        name: "Ritos Iniciais",
        parts: [
            { key: "entrada", label: "Entrada" },
            { key: "ato-penitencial", label: "Ato Penitencial" },
            { key: "gloria", label: "Glória" },
        ],
    },
    {
        name: "Liturgia da Palavra",
        parts: [
            { key: "salmo", label: "Salmo" },
            { key: "aclamacao", label: "Aclamação" },
        ],
    },
    {
        name: "Liturgia Eucarística",
        parts: [
            { key: "ofertorio", label: "Ofertório" },
            { key: "santo", label: "Santo" },
            { key: "amem", label: "Amém" },
            { key: "cordeiro", label: "Cordeiro" },
            { key: "comunhao", label: "Comunhão" },
            { key: "pos-comunhao", label: "Pós-Comunhão" },
        ],
    },
    {
        name: "Ritos Finais",
        parts: [{ key: "final", label: "Final" }],
    },
];

const groups = [
    {
        title: "Cantos devocionais",
        links: [
            { href: "/hinos", label: "Hinos" },
            { href: "/marianas", label: "Marianas" },
            { href: "/espirito-santo", label: "Espírito Santo" },
            { href: "/adoracao", label: "Adoração" },
            { href: "/padroeiro", label: "Padroeiro da Cidade" },
        ],
    },
    {
        title: "Rezar e aprender",
        links: [
            { href: "/formacao-liturgica", label: "Formação Litúrgica" },
            { href: "/guia-liturgico", label: "Guia Litúrgico" },
            { href: "/guia-do-rosario", label: "Guia do Rosário" },
            { href: "/liturgia-diaria", label: "Liturgia Diária" }
        ],
    },
    {
        title: "A JSM",
        links: [
            { href: "/", label: "Início" },
            { href: "/sobre", label: "Sobre" },
            { href: "/agenda-jsm", label: "Agenda JSM" },
            { href: "/agradecimentos", label: "Agradecimentos" },
            { href: "/contato", label: "Contato" },
            { href: "/politica-de-privacidade", label: "Política de Privacidade" },
            { href: "/termos-de-uso", label: "Termos de Uso" },
        ],
    },
];

const title = "font-[family-name:var(--font-titulo)]";
const link =
    "block rounded-lg px-3 py-2 text-gray-700 transition-colors hover:bg-amber-50 hover:text-amber-800 aria-[current=page]:bg-amber-100 aria-[current=page]:font-semibold aria-[current=page]:text-amber-900";

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const [current, setCurrent] = useState<SeasonKey | null>(null);
    const pathname = usePathname();

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (!isOpen) {
            if (dialog.open) dialog.close();
            return;
        }

        // Calculado ao abrir, para o tempo litúrgico estar sempre em dia.
        const season = currentSegment(todayInBrazil()).season;
        setCurrent(season);
        const section = dialog.querySelector<HTMLDetailsElement>(`details[data-season="${season}"]`);
        if (section) section.open = true;

        if (!dialog.open) dialog.showModal();
        document.documentElement.style.overflow = "hidden";
        return () => {
            document.documentElement.style.overflow = "";
        };
    }, [isOpen]);

    const pageLink = (href: string, label: string) => (
        <Link href={href} onClick={onClose} aria-current={pathname === href ? "page" : undefined} className={link}>
            {label}
        </Link>
    );

    // O <dialog> mantém os links no HTML mesmo fechado e cuida do foco e da tecla Esc.
    return (
        <dialog
            ref={dialogRef}
            aria-label="Menu do site"
            onClose={onClose}
            onClick={(e) => e.target === e.currentTarget && onClose()}
            className="m-0 ml-auto h-dvh max-h-none w-[88%] max-w-sm overflow-y-auto overscroll-contain border-l-4 border-amber-400 bg-white p-0 text-gray-900 shadow-2xl transition-transform duration-300 backdrop:bg-black/40 starting:open:translate-x-full"
        >
            <div className="min-h-full">
                <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-200 bg-white px-5 py-4">
                    <div className="flex items-center gap-3">
                        <Image src="/logo.png" alt="" width={36} height={36} className="rounded-full border border-gray-200" />
                        <span className={`${title} text-2xl font-bold text-amber-700`}>CantosJSM</span>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Fechar menu"
                        className="cursor-pointer rounded-lg p-2 text-gray-700 hover:bg-gray-100"
                    >
                        <X size={24} aria-hidden="true" />
                    </button>
                </div>

                <nav aria-label="Menu completo" className="space-y-8 px-5 py-6">
                    <div>
                        <h2 className={`${title} text-xl font-bold`}>Partes da Missa</h2>
                        <p className="mb-3 text-sm text-gray-600">Escolha o tempo litúrgico.</p>

                        <div className="divide-y divide-gray-200 border-y border-gray-200">
                            {seasonOrder.map((key) => (
                                <details key={key} data-season={key} className="group">
                                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-3 font-semibold [&::-webkit-details-marker]:hidden">
                                        <span>
                                            {SEASONS[key].label}
                                            {current === key && (
                                                <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900">
                                                    Agora
                                                </span>
                                            )}
                                        </span>
                                        <ChevronDown size={18} aria-hidden="true" className="transition-transform group-open:rotate-180" />
                                    </summary>

                                    <div className="space-y-3 pb-4">
                                        {pageLink(`/${key}`, `Visão geral ${SEASONS[key].ofSeason}`)}
                                        {rites.map((rite) => (
                                            <div key={rite.name}>
                                                <h3 className={`${title} px-3 text-base font-bold text-amber-700`}>{rite.name}</h3>
                                                <ul>
                                                    {rite.parts.map((part) => (
                                                        <li key={part.key}>{pageLink(`/${key}/${part.key}`, part.label)}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                        ))}
                                    </div>
                                </details>
                            ))}
                        </div>
                    </div>

                    {groups.map((group) => (
                        <div key={group.title}>
                            <h2 className={`${title} mb-2 text-xl font-bold`}>{group.title}</h2>
                            <ul className="-mx-3">
                                {group.links.map((l) => (
                                    <li key={l.href}>{pageLink(l.href, l.label)}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </nav>
            </div>
        </dialog>
    );
}
