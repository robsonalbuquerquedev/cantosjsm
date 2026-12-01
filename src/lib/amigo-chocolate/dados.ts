import type { Sorteio } from "./sorteio";

/**
 * Lê o sorteio da variável de ambiente AMIGO_SORTEIO.
 * Use somente no servidor: nunca importe em um componente "use client".
 */
export function lerSorteio(): Sorteio {
    const valor = process.env.AMIGO_SORTEIO?.trim();
    if (!valor) return {};

    try {
        // aceita o JSON puro ou o texto em Base64 gerado pelo botão "Copiar para a Vercel"
        const texto = valor.startsWith("{") ? valor : Buffer.from(valor, "base64").toString("utf8");
        const dados: unknown = JSON.parse(texto);
        const valido =
            typeof dados === "object" &&
            dados !== null &&
            !Array.isArray(dados) &&
            Object.values(dados).every((r) => typeof r?.amigo === "string" && typeof r?.codigo === "string");

        if (valido) return dados as Sorteio;
    } catch {
        // o erro original não é registrado, pois pode conter trechos do sorteio
    }

    console.error("AMIGO_SORTEIO não está no formato esperado.");
    return {};
}
