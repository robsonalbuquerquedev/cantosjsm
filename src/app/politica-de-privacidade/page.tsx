import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { H3, LI, Mail, P, UL, type LegalSection } from "@/components/institucional/LegalPage";

export const metadata: Metadata = {
    title: { absolute: "Política de Privacidade | CantosJSM" },
    description:
        "Leia a Política de Privacidade do CantosJSM. Entenda como seus dados são coletados, utilizados e protegidos na plataforma desenvolvida por Robson Albuquerque em parceria com a Juventude de Santa Maria (JSM).",
    alternates: { canonical: "https://cantosjsm.com.br/politica-de-privacidade" },
    openGraph: {
        title: "Política de Privacidade | CantosJSM",
        description:
            "Saiba como seus dados são tratados e protegidos na plataforma CantosJSM, criada por Robson Albuquerque em parceria com a Juventude de Santa Maria (JSM).",
        url: "https://cantosjsm.com.br/politica-de-privacidade",
        siteName: "CantosJSM",
        images: [
            {
                url: "https://cantosjsm.com.br/og-politica-privacidade.png",
                width: 1200,
                height: 630,
                alt: "Política de Privacidade - CantosJSM",
            },
        ],
        locale: "pt_BR",
        type: "article",
    },
    twitter: {
        card: "summary_large_image",
        title: "Política de Privacidade | CantosJSM",
        description: "Confira como seus dados são utilizados e armazenados na plataforma CantosJSM.",
        images: ["https://cantosjsm.com.br/og-politica-privacidade.png"],
    },
};

const link = "font-semibold text-amber-800 underline underline-offset-2";

const sections: LegalSection[] = [
    {
        id: "introducao",
        title: "Introdução",
        content: (
            <>
                <P>
                    O <strong>CantosJSM</strong> é um projeto desenvolvido pela <strong>Juventude de Santa Maria (JSM)</strong> com o objetivo de facilitar o acesso a cantos litúrgicos para uso comunitário e pastoral.
                </P>
                <P>Ao acessar nosso site, você declara estar ciente e de acordo com esta Política.</P>
            </>
        ),
    },
    {
        id: "coleta",
        title: "Coleta de Informações",
        content: (
            <>
                <H3>2.1. Dados fornecidos voluntariamente</H3>
                <P>Coletamos dados enviados através de formulários, como:</P>
                <UL>
                    <LI>Nome</LI>
                    <LI>E-mail</LI>
                    <LI>Conteúdo da mensagem</LI>
                    <LI>Sugestões enviadas ao projeto</LI>
                </UL>
                <H3>2.2. Dados coletados automaticamente</H3>
                <P>Durante sua navegação, podem ser coletadas informações técnicas como:</P>
                <UL>
                    <LI>Endereço IP</LI>
                    <LI>Tipo de navegador</LI>
                    <LI>Sistema operacional</LI>
                    <LI>Páginas visitadas</LI>
                    <LI>Uso de cookies essenciais</LI>
                </UL>
            </>
        ),
    },
    {
        id: "cookies",
        title: "Uso de Cookies",
        content: (
            <>
                <P>Utilizamos cookies para melhorar a experiência, lembrar preferências e gerar estatísticas de acesso.</P>
                <H3>3.1. Serviços de terceiros</H3>
                <P>Para manter o site gratuito e entender como ele é usado, utilizamos serviços do Google:</P>
                <UL>
                    <LI><strong>Google Analytics:</strong> gera estatísticas de acesso, como páginas visitadas e tempo de permanência.</LI>
                    <LI><strong>Google AdSense:</strong> exibe anúncios. O Google e seus parceiros podem usar cookies para mostrar anúncios com base em suas visitas a este e a outros sites.</LI>
                </UL>
                <P>
                    Você pode gerenciar a personalização de anúncios em{" "}
                    <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className={link}>adssettings.google.com</a>{" "}
                    e saber mais sobre como o Google usa dados de sites parceiros em{" "}
                    <a href="https://policies.google.com/technologies/partner-sites?hl=pt-BR" target="_blank" rel="noopener noreferrer" className={link}>policies.google.com/technologies/partner-sites</a>.
                    Também é possível bloquear ou apagar cookies nas configurações do seu navegador.
                </P>
                <P>
                    O envio dos formulários do site é processado por serviço de terceiros (FormSubmit) e a hospedagem é feita na Vercel, que podem registrar dados técnicos de acesso. Algumas preferências simples podem ser guardadas no próprio navegador (armazenamento local).
                </P>
            </>
        ),
    },
    {
        id: "uso-dados",
        title: "Uso dos Dados",
        content: (
            <>
                <P>Os dados coletados são utilizados exclusivamente para:</P>
                <UL>
                    <LI>Responder mensagens</LI>
                    <LI>Aprimorar o site</LI>
                    <LI>Garantir segurança</LI>
                    <LI>Gerar estatísticas internas</LI>
                </UL>
            </>
        ),
    },
    {
        id: "imagem",
        title: "Direito de Imagem",
        content: (
            <P>As imagens utilizadas (background, logo e fotos institucionais) são exibidas sempre com autorização dos participantes.</P>
        ),
    },
    {
        id: "autoral",
        title: "Direito Autoral",
        content: (
            <P>
                Exibimos apenas trechos permitidos de obras protegidas e letras completas somente quando se trata de músicas de domínio público, obras originais da JSM ou músicas com autorização expressa. Veja também os{" "}
                <Link href="/termos-de-uso" className={link}>Termos de Uso</Link>.
            </P>
        ),
    },
    {
        id: "seguranca",
        title: "Armazenamento e Segurança",
        content: (
            <P>Tratamos dados de acordo com a LGPD, adotando medidas técnicas de proteção contra acesso indevido, uso indevido ou destruição.</P>
        ),
    },
    {
        id: "direitos",
        title: "Direitos do Usuário",
        content: <P>O usuário pode solicitar acesso, correção ou exclusão de seus dados pessoais.</P>,
    },
    {
        id: "menores",
        title: "Dados de Menores",
        content: <P>Não coletamos dados pessoais de menores sem autorização dos responsáveis.</P>,
    },
    {
        id: "contato",
        title: "Contato",
        content: (
            <>
                <P>Para solicitações relacionadas à privacidade:</P>
                <div><Mail /></div>
            </>
        ),
    },
    {
        id: "alteracoes",
        title: "Alterações desta Política",
        content: <P>Esta Política pode ser atualizada a qualquer momento para adequações legais ou melhorias do projeto.</P>,
    },
    {
        id: "aceite",
        title: "Aceitação desta Política",
        content: <P>Ao usar o CantosJSM, você concorda com esta Política de Privacidade.</P>,
    },
];

export default function PoliticaDePrivacidadePage() {
    return (
        <LegalPage
            eyebrow="Política de Privacidade"
            title="Política de Privacidade — CantosJSM"
            updated="5 de dezembro de 2026"
            summary={[
                "Só coletamos nome, e-mail e mensagem quando você nos escreve.",
                "Usamos Google Analytics e AdSense; você pode ajustar os anúncios nas configurações do Google.",
                "Tratamos dados conforme a LGPD e você pode pedir acesso, correção ou exclusão.",
                "Dúvidas: jsmribeiraope@gmail.com.",
            ]}
            sections={sections}
            other={{ href: "/termos-de-uso", label: "Termos de Uso" }}
        />
    );
}
