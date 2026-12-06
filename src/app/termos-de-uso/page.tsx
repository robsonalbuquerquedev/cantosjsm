import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { LI, Mail, P, UL, type LegalSection } from "@/components/institucional/LegalPage";

export const metadata: Metadata = {
    title: { absolute: "Termos de Uso | CantosJSM" },
    description:
        "Leia os Termos de Uso do CantosJSM e entenda as regras, responsabilidades e condições de uso da plataforma criada por Robson Albuquerque em parceria com a Juventude de Santa Maria (JSM).",
    alternates: { canonical: "https://cantosjsm.com.br/termos-de-uso" },
    openGraph: {
        title: "Termos de Uso | CantosJSM",
        description:
            "Confira as condições e diretrizes para utilização da plataforma CantosJSM, desenvolvida por Robson Albuquerque e pela Juventude de Santa Maria (JSM).",
        url: "https://cantosjsm.com.br/termos-de-uso",
        siteName: "CantosJSM",
        images: [
            {
                url: "https://cantosjsm.com.br/og-termos-uso.png",
                width: 1200,
                height: 630,
                alt: "Termos de Uso - CantosJSM",
            },
        ],
        locale: "pt_BR",
        type: "article",
    },
    twitter: {
        card: "summary_large_image",
        title: "Termos de Uso | CantosJSM",
        description:
            "Saiba todas as regras, diretrizes e condições para utilizar os recursos do CantosJSM com segurança e clareza.",
        images: ["https://cantosjsm.com.br/og-termos-uso.png"],
    },
};

const sections: LegalSection[] = [
    {
        id: "aceitacao",
        title: "Aceitação dos Termos",
        content: (
            <P>
                Ao acessar e utilizar o site <strong>CantosJSM</strong>, o usuário declara estar de acordo com estes Termos de Uso. Caso não concorde com algum item, recomenda-se interromper imediatamente o uso do site.
            </P>
        ),
    },
    {
        id: "finalidade",
        title: "Finalidade do Projeto",
        content: (
            <>
                <P>
                    O CantosJSM é um projeto desenvolvido pela <strong>Juventude de Santa Maria (JSM)</strong>, com o objetivo de facilitar o acesso a cantos litúrgicos para uso pastoral, ensaios, encontros, celebrações e formações religiosas.
                </P>
                <P>
                    O site é disponibilizado gratuitamente para a comunidade e para quem desejar utilizar seu conteúdo de maneira pastoral e não comercial.
                </P>
            </>
        ),
    },
    {
        id: "uso-permitido",
        title: "Uso Permitido",
        content: (
            <>
                <P>É permitido ao usuário:</P>
                <UL>
                    <LI>Acessar e visualizar cantos litúrgicos</LI>
                    <LI>Utilizar o site para apoio pastoral e musical</LI>
                    <LI>Compartilhar links do site com grupos religiosos</LI>
                    <LI>Enviar sugestões de músicas pelo formulário</LI>
                </UL>
                <P>
                    Todo uso deve respeitar os direitos autorais e as diretrizes descritas nesta página e na{" "}
                    <Link href="/politica-de-privacidade" className="font-semibold text-amber-800 underline underline-offset-2">Política de Privacidade</Link>.
                </P>
            </>
        ),
    },
    {
        id: "uso-proibido",
        title: "Uso Proibido",
        content: (
            <>
                <P>É proibido ao usuário:</P>
                <UL>
                    <LI>Reproduzir ou redistribuir letras protegidas por direitos autorais</LI>
                    <LI>Copiar trechos completos de músicas para fins comerciais sem autorização</LI>
                    <LI>Fazer download automatizado do conteúdo do site</LI>
                    <LI>Tentar modificar, invadir ou prejudicar o funcionamento do site</LI>
                    <LI>Utilizar o nome CantosJSM para fins comerciais sem permissão</LI>
                </UL>
            </>
        ),
    },
    {
        id: "titularidade",
        title: "Titularidade do Conteúdo",
        content: (
            <>
                <P>O conteúdo original do site (design, organização, textos, códigos e ilustrações) pertence à JSM.</P>
                <P>Letras de músicas são exibidas de acordo com sua situação jurídica:</P>
                <UL>
                    <LI>Trechos de obras protegidas são exibidos conforme permitido pela lei</LI>
                    <LI>Letras completas são exibidas apenas em músicas de domínio público ou obras originais/autorais</LI>
                    <LI>Links externos são sempre informados para acesso à letra integral quando necessário</LI>
                </UL>
            </>
        ),
    },
    {
        id: "imagem",
        title: "Direito de Imagem",
        content: (
            <>
                <P>
                    As imagens utilizadas no site (background, logo, fotos institucionais) são exibidas com autorização prévia dos membros participantes.
                </P>
                <P>
                    Caso algum participante deseje remover sua imagem, poderá solicitar alteração conforme a <a href="#contato" className="font-semibold text-amber-800 underline underline-offset-2">seção 9</a> destes Termos.
                </P>
            </>
        ),
    },
    {
        id: "responsabilidade-usuario",
        title: "Responsabilidade do Usuário",
        content: (
            <P>O usuário é responsável por garantir que seu uso do site esteja de acordo com as leis aplicáveis e com estes Termos.</P>
        ),
    },
    {
        id: "limitacao",
        title: "Limitação de Responsabilidade",
        content: (
            <P>
                O CantosJSM é um projeto comunitário, sem fins lucrativos. Embora busquemos manter o site sempre atualizado e funcional, não podemos garantir ausência de erros, indisponibilidade temporária ou informações desatualizadas.
            </P>
        ),
    },
    {
        id: "contato",
        title: "Solicitações, Remoções e Contato",
        content: (
            <>
                <P>Para solicitações de dados, remoção de imagem, atualização de informações ou dúvidas gerais, entre em contato através de:</P>
                <div><Mail /></div>
            </>
        ),
    },
    {
        id: "alteracoes",
        title: "Alterações destes Termos",
        content: (
            <P>Estes Termos podem ser modificados a qualquer momento para adequações legais, melhorias do projeto ou mudanças no funcionamento do site.</P>
        ),
    },
    {
        id: "aceite-final",
        title: "Aceitação dos Termos",
        content: (
            <P>Ao utilizar o CantosJSM, o usuário declara ter lido, compreendido e aceito integralmente estes Termos de Uso.</P>
        ),
    },
];

export default function TermosDeUsoPage() {
    return (
        <LegalPage
            eyebrow="Termos de Uso"
            title="Termos de Uso — CantosJSM"
            updated="5 de dezembro de 2026"
            summary={[
                "O CantosJSM é gratuito e feito para uso pastoral, não comercial.",
                "Letras protegidas não podem ser reproduzidas ou redistribuídas.",
                "Letras completas só aparecem quando são de domínio público ou autorais.",
                "Pedidos de remoção de imagem ou de dados: jsmribeiraope@gmail.com.",
            ]}
            sections={sections}
            other={{ href: "/politica-de-privacidade", label: "Política de Privacidade" }}
        />
    );
}
