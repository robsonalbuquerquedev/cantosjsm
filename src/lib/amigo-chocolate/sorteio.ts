export type Registro = { amigo: string; codigo: string };
export type Sorteio = Record<string, Registro>;

export const PARTICIPANTES_INICIAIS = [
    "Bia", "Anny", "Milena", "Henrique", "Rawane", "Robson", "Vitória", "Ana Luiza",
    "Eduardo", "Mª Heliza", "Max", "Enilson", "Kênia", "Ir. Graça", "Ir. Rebeca", "Ir. Sílvia",
];

export const MINIMO_PARTICIPANTES = 3;

/** Inteiro entre 0 e max - 1, sem viés, usando o gerador criptográfico. */
function inteiroAleatorio(max: number): number {
    const limite = Math.floor(0x100000000 / max) * max;
    const valor = new Uint32Array(1);
    do crypto.getRandomValues(valor);
    while (valor[0] >= limite);
    return valor[0] % max;
}

/** Fisher-Yates */
function embaralhar<T>(lista: readonly T[]): T[] {
    const copia = [...lista];
    for (let i = copia.length - 1; i > 0; i--) {
        const j = inteiroAleatorio(i + 1);
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
}

/**
 * Embaralha até ninguém ficar na própria posição. Assim todas as combinações
 * válidas têm a mesma chance (em média são menos de 3 tentativas).
 */
function sortearAmigos(nomes: readonly string[]): string[] {
    let amigos: string[];
    do amigos = embaralhar(nomes);
    while (amigos.some((amigo, i) => amigo === nomes[i]));
    return amigos;
}

/** Códigos de 8 caracteres hexadecimais, sem repetição. */
function gerarCodigos(quantidade: number): string[] {
    const codigos = new Set<string>();
    while (codigos.size < quantidade) {
        codigos.add(crypto.randomUUID().slice(0, 8).toUpperCase());
    }
    return [...codigos];
}

export function criarSorteio(nomes: readonly string[]): Sorteio {
    if (nomes.length < MINIMO_PARTICIPANTES) {
        throw new Error(`São necessários pelo menos ${MINIMO_PARTICIPANTES} participantes.`);
    }
    if (new Set(nomes.map((n) => n.toLocaleLowerCase("pt-BR"))).size !== nomes.length) {
        throw new Error("Há nomes repetidos na lista.");
    }

    const amigos = sortearAmigos(nomes);
    const codigos = gerarCodigos(nomes.length);

    return Object.fromEntries(nomes.map((nome, i) => [nome, { amigo: amigos[i], codigo: codigos[i] }]));
}

/** Confere o resultado de forma independente do algoritmo que o gerou. */
export function validarSorteio(sorteio: Sorteio, nomes: readonly string[]) {
    const registros = Object.entries(sorteio);
    const sorteados = registros.map(([, r]) => r.amigo);
    const unicos = new Set(sorteados);

    const resultado = {
        participantes: nomes.length,
        combinacoes: registros.length,
        autoSorteios: registros.filter(([nome, r]) => nome === r.amigo).length,
        repetidos: sorteados.length - unicos.size,
        semSerSorteado: nomes.filter((n) => !unicos.has(n)).length,
        semAmigo: nomes.filter((n) => !sorteio[n] || !nomes.includes(sorteio[n].amigo)).length,
        codigosUnicos: new Set(registros.map(([, r]) => r.codigo)).size === registros.length,
    };

    return {
        ...resultado,
        valido:
            resultado.combinacoes === resultado.participantes &&
            resultado.autoSorteios === 0 &&
            resultado.repetidos === 0 &&
            resultado.semSerSorteado === 0 &&
            resultado.semAmigo === 0 &&
            resultado.codigosUnicos,
    };
}
