const title = "font-[family-name:var(--font-titulo)]";

const projects = [
    {
        name: "Aprender Violão Online",
        url: "https://aprenderviolaoonline.com.br/",
        text: "Para acompanhar os cantos com mais segurança: acordes, ritmo e harmonia no violão.",
        pages: [
            { path: "formacao-de-acordes", label: "Como os acordes são formados" },
            { path: "campo-harmonico", label: "Campo harmônico" },
            { path: "batidas-basicas", label: "Batidas básicas" },
        ],
        span: "md:col-span-3",
    },
    {
        name: "EnglishStudyHub",
        url: "https://englishstudyhub.com.br/",
        text: "Estudo gratuito de inglês em português, com módulos do básico ao avançado.",
        pages: [
            { path: "niveis", label: "Escolher um nível" },
            { path: "glossario", label: "Glossários por tema" },
        ],
        span: "md:col-span-2",
    },
];

// Sites do mesmo autor: link comum (sem "sponsored" ou "nofollow").
// Sem "noreferrer", para que o outro site saiba que a visita veio do CantosJSM.
const external = { target: "_blank", rel: "noopener" };

export default function OtherProjects() {
    return (
        <aside aria-labelledby="titulo-projetos">
            <h2 id="titulo-projetos" className={`${title} text-3xl font-bold text-gray-900`}>
                Outros projetos do autor
            </h2>

            <div className="mt-6 grid gap-4 md:grid-cols-5">
                {projects.map((project) => (
                    <div key={project.url} className={`rounded-3xl border border-gray-200 bg-white p-6 ${project.span}`}>
                        <h3 className={`${title} text-2xl font-bold`}>
                            <a href={project.url} {...external} className="text-gray-900 underline decoration-amber-400 decoration-2 underline-offset-4 hover:text-amber-700">
                                {project.name}
                            </a>
                        </h3>
                        <p className="mt-2 text-gray-600">{project.text}</p>
                        <ul className="mt-5 flex flex-wrap gap-2">
                            {project.pages.map((page) => (
                                <li key={page.path}>
                                    <a
                                        href={`${project.url}${page.path}`}
                                        {...external}
                                        className="block rounded-full border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-800 transition hover:border-amber-500 hover:bg-amber-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600"
                                    >
                                        {page.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </aside>
    );
}