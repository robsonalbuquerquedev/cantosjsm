import Link from "next/link";
import { SEASONS } from "@/lib/liturgia";

const seasonLinks = (["advento", "natal", "quaresma", "pascoa", "tempo-comum"] as const).map((key) => ({
    href: `/${key}`,
    label: SEASONS[key].label,
}));

const columns = [
    {
        id: "rodape-tempos",
        title: "Tempos litúrgicos",
        links: [...seasonLinks, { href: "/#roteiro", label: "Partes da Missa" }],
    },
    {
        id: "rodape-devocionais",
        title: "Cantos devocionais",
        links: [
            { href: "/hinos", label: "Hinos litúrgicos" },
            { href: "/marianas", label: "Cantos marianos" },
            { href: "/espirito-santo", label: "Espírito Santo" },
            { href: "/adoracao", label: "Adoração" },
            { href: "/padroeiro", label: "Padroeiro da cidade" },
        ],
    },
    {
        id: "rodape-aprender",
        title: "Rezar e aprender",
        links: [
            { href: "/guia-liturgico", label: "Guia litúrgico" },
            { href: "/guia-do-rosario", label: "Guia do Rosário" },
            { href: "/formacao-liturgica", label: "Formação litúrgica" },
            { href: "/liturgia-diaria", label: "Liturgia Diária" }
        ],
    },
    {
        id: "rodape-jsm",
        title: "A JSM",
        links: [
            { href: "/", label: "Página inicial" },
            { href: "/sobre", label: "Sobre" },
            { href: "/agenda-jsm", label: "Agenda JSM" },
            { href: "/agradecimentos", label: "Agradecimentos" },
            { href: "/contato", label: "Contato" },
        ],
    },
];

const projects = [
    { href: "https://aprenderviolaoonline.com.br/", label: "Aprender Violão Online" },
    { href: "https://englishstudyhub.com.br/", label: "EnglishStudyHub" },
];

const title = "font-[family-name:var(--font-titulo)]";
const link =
    "inline-block py-1.5 text-gray-600 underline-offset-4 transition-colors hover:text-amber-700 hover:underline";

export default function Footer() {
    return (
        <footer className="mt-16 w-full border-t border-gray-200 bg-white text-gray-900 md:mt-24">
            {/* filete âmbar, a mesma cor de destaque do cabeçalho */}
            <div aria-hidden="true" className="h-1 bg-amber-400" />

            <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-10 px-4 py-12 md:grid-cols-6 md:px-6">
                <div className="col-span-2">
                    <Link href="/" className={`${title} text-3xl font-bold text-amber-700`}>
                        CantosJSM
                    </Link>
                    <p className="mt-2 max-w-xs leading-relaxed text-gray-600">
                        Cantos por tempo litúrgico e momento da Missa, um serviço da Juventude de Santa Maria.
                    </p>
                </div>

                {columns.map((column) => (
                    <nav key={column.id} aria-labelledby={column.id}>
                        <h2 id={column.id} className="mb-2 text-lg font-bold">
                            {column.title}
                        </h2>
                        <ul>
                            {column.links.map((item) => (
                                <li key={item.href}>
                                    <Link href={item.href} className={link}>
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                ))}
            </div>

            <div className="border-t border-gray-200">
                <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 text-sm text-gray-600 md:px-6">
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
                        <span className="font-semibold text-gray-900">Outros projetos do autor</span>
                        {projects.map((project) => (
                            // site do mesmo autor: sem "noreferrer", para o destino reconhecer a origem
                            <a key={project.href} href={project.href} target="_blank" rel="noopener" className={link}>
                                {project.label}
                            </a>
                        ))}
                    </div>

                    <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                        <p>
                            © {new Date().getFullYear()} CantosJSM. Feito com{" "}
                            <span aria-hidden="true" className="text-red-500">♥</span>
                            <span className="sr-only">carinho</span> pela JSM.
                        </p>
                        <div className="flex flex-wrap gap-x-5">
                            <Link href="/politica-de-privacidade" className={link}>
                                Política de Privacidade
                            </Link>
                            <Link href="/termos-de-uso" className={link}>
                                Termos de Uso
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
