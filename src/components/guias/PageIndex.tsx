/** Índice da página: acompanha a rolagem e leva a cada seção. */
export default function PageIndex({ items }: { items: { id: string; label: string }[] }) {
    return (
        <nav aria-label="Nesta página" className="sticky top-0 z-10 -mx-4 bg-[#fafaf9]/95 px-4 py-3 backdrop-blur md:-mx-6 md:px-6">
            <ul className="flex gap-2 overflow-x-auto pb-1">
                {items.map((item) => (
                    <li key={item.id} className="shrink-0">
                        <a
                            href={`#${item.id}`}
                            className="block rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-800 transition-colors hover:border-amber-500 hover:bg-amber-50"
                        >
                            {item.label}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
