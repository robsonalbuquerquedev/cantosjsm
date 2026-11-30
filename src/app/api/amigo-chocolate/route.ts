import { createHash, timingSafeEqual } from "node:crypto";
// Este arquivo só roda no servidor: o sorteio não é enviado ao navegador.
import { lerSorteio } from "@/lib/amigo-chocolate/dados";

/**
 * Limite simples de tentativas erradas por endereço. Fica na memória de cada
 * instância do servidor, portanto é uma barreira básica, não absoluta.
 */
const MAXIMO_ERROS = 20;
const JANELA = 10 * 60 * 1000;
const erros = new Map<string, { total: number; ate: number }>();

function bloqueado(chave: string) {
    const registro = erros.get(chave);
    if (registro && registro.ate < Date.now()) erros.delete(chave);
    return (erros.get(chave)?.total ?? 0) >= MAXIMO_ERROS;
}

function registrarErro(chave: string) {
    const atual = erros.get(chave) ?? { total: 0, ate: Date.now() + JANELA };
    erros.set(chave, { ...atual, total: atual.total + 1 });
}

/** Comparação em tempo constante. */
function iguais(a: string, b: string) {
    const hash = (texto: string) => createHash("sha256").update(texto).digest();
    return timingSafeEqual(hash(a), hash(b));
}

const responder = (corpo: object, status = 200) =>
    Response.json(corpo, { status, headers: { "Cache-Control": "no-store" } });

const texto = (valor: unknown) => (typeof valor === "string" ? valor.slice(0, 100) : "");

export async function POST(request: Request) {
    const corpo = await request.json().catch(() => null);
    const acao = texto(corpo?.acao);

    if (acao !== "entrar" && acao !== "consultar") {
        return responder({ erro: "Pedido inválido." }, 400);
    }

    const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
    const chave = `${acao}:${ip}`;

    if (bloqueado(chave)) {
        return responder({ erro: "Muitas tentativas. Aguarde alguns minutos." }, 429);
    }

    if (acao === "entrar") {
        const senha = process.env.AMIGO_ADMIN_SENHA;
        if (!senha) {
            return responder({ erro: "Defina a variável AMIGO_ADMIN_SENHA no servidor." }, 503);
        }
        if (!iguais(texto(corpo.senha), senha)) {
            registrarErro(chave);
            return responder({ erro: "Senha incorreta." }, 401);
        }
        return responder({ ok: true });
    }

    const sorteio = lerSorteio();

    if (Object.keys(sorteio).length === 0) {
        return responder({ erro: "O sorteio ainda não foi publicado." }, 503);
    }

    const nome = texto(corpo.nome);
    const codigo = texto(corpo.codigo).trim().toUpperCase();
    const registro = Object.hasOwn(sorteio, nome) ? sorteio[nome] : undefined;

    // A mesma mensagem para nome ou código errado.
    if (!registro || !iguais(codigo, registro.codigo.toUpperCase())) {
        registrarErro(chave);
        return responder({ erro: "Nome ou código não conferem. Revise e tente de novo." }, 401);
    }

    // Somente o amigo de quem consultou.
    return responder({ amigo: registro.amigo });
}
