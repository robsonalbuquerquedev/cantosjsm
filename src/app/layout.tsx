import Script from "next/script";
import type { Metadata } from "next";
import "./globals.css";
import { Crimson_Text } from "next/font/google";
import BreadcrumbInjector from "@/components/BreadcrumbInjector";
import MainLayout from "@/components/layout/MainLayout";

const titleFont = Crimson_Text({
    subsets: ["latin"],
    weight: ["600", "700"],
    variable: "--font-titulo",
    display: "swap",
});

const siteUrl = "https://cantosjsm.com.br";
const adsenseClient = "ca-pub-9360124149047745";
const gaId = "G-CXDPWPXL2E";

const description =
    "Cantos católicos por tempo litúrgico e momento da Missa, cantos devocionais, guias e formação para ministérios de música.";

// Valores padrão do site. Canonical, og:url e og:title ficam em cada página:
// o que for definido aqui é herdado por todas as que não definirem o próprio.
export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),

    title: {
        default: "CantosJSM | Cantos para a Missa por Tempo Litúrgico",
        template: "%s | CantosJSM",
    },
    description,
    category: "Religious Music and Liturgy",

    authors: [
        { name: "Robson Albuquerque", url: "https://robsonverse.vercel.app" },
        { name: "Juventude de Santa Maria (JSM)" },
    ],
    creator: "Robson Albuquerque",
    publisher: "CantosJSM",

    openGraph: {
        siteName: "CantosJSM",
        type: "website",
        locale: "pt_BR",
        images: [
            {
                url: "/og-image.png",
                width: 1200,
                height: 630,
                alt: "CantosJSM - Cantos Litúrgicos Católicos",
            },
        ],
    },

    twitter: {
        card: "summary_large_image",
        images: ["/og-image.png"],
    },

    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-snippet": -1,
            "max-image-preview": "large",
            "max-video-preview": -1,
        },
    },

    // Tag de verificação do AdSense
    other: {
        "google-adsense-account": adsenseClient,
    },
};

// Dados estruturados da organização e do site (valem para todas as páginas)
const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Organization",
            "@id": `${siteUrl}/#organizacao`,
            name: "CantosJSM",
            alternateName: "Juventude de Santa Maria",
            url: siteUrl,
            logo: `${siteUrl}/logo.png`,
            sameAs: ["https://www.instagram.com/juventudesantamaria/"],
            founder: {
                "@type": "Person",
                name: "Robson Albuquerque",
                url: "https://robsonverse.vercel.app/",
                sameAs: [
                    "https://www.instagram.com/robson.albuquerque_cm/",
                    "https://www.facebook.com/robson.albuquerque098",
                ],
            },
        },
        {
            "@type": "WebSite",
            "@id": `${siteUrl}/#site`,
            name: "CantosJSM",
            url: siteUrl,
            description,
            inLanguage: "pt-BR",
            publisher: { "@id": `${siteUrl}/#organizacao` },
        },
    ],
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="pt-BR" className={titleFont.variable} data-scroll-behavior="smooth">
            <head>
                {/* AdSense: <script> comum, pois o next/script acrescenta um atributo que o AdSense não aceita */}
                <script
                    async
                    src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClient}`}
                    crossOrigin="anonymous"
                />
            </head>

            <body>
                {/* <script> comum para o JSON-LD já sair no HTML do servidor */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />

                <BreadcrumbInjector />
                <MainLayout>{children}</MainLayout>

                {/* Google Analytics 4 */}
                <Script
                    src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
                    strategy="afterInteractive"
                />
                <Script id="ga4-init-cantosjsm" strategy="afterInteractive">
                    {`
                        window.dataLayer = window.dataLayer || [];
                        function gtag(){dataLayer.push(arguments);}
                        gtag('js', new Date());
                        gtag('config', '${gaId}', { allow_ad_personalization_signals: false });
                    `}
                </Script>
            </body>
        </html>
    );
}