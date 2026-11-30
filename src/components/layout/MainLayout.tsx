import Header from "@/components/Header";
import Footer from "@/components/Footer";

interface MainLayoutProps {
    children: React.ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
    return (
        // O fundo claro vem do globals.css
        <div className="flex min-h-screen flex-col">
            {/* O componente Header já usa a tag <header> */}
            <Header />

            {/* Mesma largura e margem lateral do cabeçalho */}
            <main className="w-full flex-1">
                <div className="mx-auto w-full max-w-6xl px-4 py-6 md:px-6 md:py-10">
                    {children}
                </div>
            </main>

            <footer className="mt-10">
                <Footer />
            </footer>
        </div>
    );
}