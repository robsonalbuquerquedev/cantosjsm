import type { Sorteio } from "./sorteio";

/**
 * Lê o sorteio da variável de ambiente AMIGO_SORTEIO.
 * Use somente no servidor: nunca importe em um componente "use client".
 */
export function lerSorteio(): Sorteio {
    const texto = process.env.AMIGO_SORTEIO;
    if (!texto) return {};

    try {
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
