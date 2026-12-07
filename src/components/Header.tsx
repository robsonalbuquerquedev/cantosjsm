"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu } from "lucide-react";
import Sidebar from "@/components/Sidebar";

const guides = [
    { href: "/guia-liturgico", label: "Guia Litúrgico" },
    { href: "/guia-do-rosario", label: "Guia do Rosário" },
    { href: "/liturgia-diaria", label: "Liturgia Diária" }
];

const item =
    "whitespace-nowrap border-b-2 py-1 text-sm font-medium transition-colors hover:text-amber-700";

export default function Header() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isGuidesOpen, setIsGuidesOpen] = useState(false);
    const guidesRef = useRef<HTMLDivElement>(null);
    const pathname = usePathname();

    // Fecha o submenu ao clicar fora ou apertar Esc.
    useEffect(() => {
        if (!isGuidesOpen) return;
        const onPointer = (e: PointerEvent) => {
            if (!guidesRef.current?.contains(e.target as Node)) setIsGuidesOpen(false);
        };
        const onKey = (e: KeyboardEvent) => {
            if (e.key !== "Escape") return;
            setIsGuidesOpen(false);
            guidesRef.current?.querySelector("button")?.focus();
        };
        document.addEventListener("pointerdown", onPointer);
        document.addEventListener("keydown", onKey);
        return () => {
            document.removeEventListener("pointerdown", onPointer);
            document.removeEventListener("keydown", onKey);
        };
    }, [isGuidesOpen]);

    const isActive = (href: string) =>
        href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

    const navLink = (href: string, label: string) => (
        <Link
            href={href}
            aria-current={isActive(href) ? "page" : undefined}
            className={`${item} ${isActive(href) ? "border-amber-400 text-amber-700" : "border-transparent text-gray-700"}`}
        >
            {label}
        </Link>
    );

    const guidesActive = guides.some((g) => isActive(g.href));

    return (
        <>
            <header className="relative z-20 w-full border-b border-gray-200 bg-white">
                <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
                    <Link href="/" className="flex items-center gap-3">
                        {/* o nome ao lado já descreve o link */}
                        <Image src="/logo.png" alt="" width={42} height={42} className="rounded-full border border-gray-200" />
                        <span className="font-[family-name:var(--font-titulo)] text-2xl font-bold text-amber-700">
                            CantosJSM
                        </span>
                    </Link>

                    <nav aria-label="Principal" className="hidden items-center gap-6 lg:flex">
                        {navLink("/", "Início")}
                        {navLink("/formacao-liturgica", "Formação Litúrgica")}

                        <div ref={guidesRef} className="relative">
                            <button
                                type="button"
                                aria-expanded={isGuidesOpen}
                                aria-controls="menu-guias"
                                onClick={() => setIsGuidesOpen((open) => !open)}
                                className={`${item} flex cursor-pointer items-center gap-1 ${
                                    guidesActive ? "border-amber-400 text-amber-700" : "border-transparent text-gray-700"
                                }`}
                            >
                                Guias
                                <ChevronDown size={16} className={`transition-transform ${isGuidesOpen ? "rotate-180" : ""}`} />
                            </button>

                            {/* sempre no HTML, apenas escondido quando fechado */}
                            <ul
                                id="menu-guias"
                                hidden={!isGuidesOpen}
                                className="absolute left-0 mt-3 w-52 overflow-hidden rounded-2xl border border-gray-200 bg-white py-1 shadow-xl"
                            >
                                {guides.map((guide) => (
                                    <li key={guide.href}>
                                        <Link
                                            href={guide.href}
                                            onClick={() => setIsGuidesOpen(false)}
                                            aria-current={isActive(guide.href) ? "page" : undefined}
                                            className="block px-4 py-3 text-sm text-gray-800 hover:bg-amber-50 aria-[current=page]:font-semibold aria-[current=page]:text-amber-700"
                                        >
                                            {guide.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {navLink("/sobre", "Sobre")}
                        {navLink("/agradecimentos", "Agradecimentos")}
                        {navLink("/contato", "Contato")}

                        <button
                            type="button"
                            aria-haspopup="dialog"
                            onClick={() => setIsSidebarOpen(true)}
                            className="cursor-pointer whitespace-nowrap rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-semibold text-gray-900 transition hover:bg-amber-300"
                        >
                            Partes da Missa
                        </button>
                    </nav>

                    {/* Celular e tablet */}
                    <button
                        type="button"
                        aria-haspopup="dialog"
                        onClick={() => setIsSidebarOpen(true)}
                        className="flex cursor-pointer items-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-semibold text-gray-900 lg:hidden"
                    >
                        <Menu size={20} aria-hidden="true" />
                        Menu
                    </button>
                </div>
            </header>

            <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
        </>
    );
}
