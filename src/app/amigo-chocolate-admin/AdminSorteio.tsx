"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import Confetti from "react-confetti";
import Roleta from "@/components/amigo-chocolate/Roleta";
import {
    MINIMO_PARTICIPANTES,
    PARTICIPANTES_INICIAIS,
    Sorteio,
    criarSorteio,
    validarSorteio,
} from "@/lib/amigo-chocolate/sorteio";
import { useRoleta } from "@/lib/amigo-chocolate/useRoleta";

type Etapa = "login" | "preparo" | "embaralhando" | "aquecimento" | "sorteando" | "concluido";

/** O que aparece no lugar do amigo quando os pares estão ocultos. */
const SEGREDO = "🎁";

const cartao = "rounded-[2rem] bg-gradient-to-b from-[#6b3a22] to-[#2b160c] p-6 text-[#fff3e4] shadow-2xl md:p-10";
const botao =
    "cursor-pointer rounded-2xl bg-[#f2c14e] px-6 py-4 text-lg font-bold text-[#2b160c] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#ffd36b] disabled:cursor-not-allowed disabled:opacity-50";
const campo =
    "w-full rounded-2xl border-2 border-[#c8956d]/60 bg-[#fff3e4] px-4 py-3 text-lg text-[#2b160c] focus:border-[#f2c14e]";

export default function AdminSorteio() {
    const [etapa, setEtapa] = useState<Etapa>("login");
    const [senha, setSenha] = useState("");
    const [nomes, setNomes] = useState(PARTICIPANTES_INICIAIS);
    const [novoNome, setNovoNome] = useState("");
    const [sorteio, setSorteio] = useState<Sorteio>({});
    const [indice, setIndice] = useState(0);
    const [revelados, setRevelados] = useState(0);
    const [erro, setErro] = useState("");
    const [aviso, setAviso] = useState("");
    const [salvo, setSalvo] = useState(false);
    // Desligado por padrão: pares e códigos não são desenhados na tela.
    const [mostrar, setMostrar] = useState(false);
    const [tela, setTela] = useState({ width: 0, height: 0 });
    const palco = useRef<HTMLElement>(null);
    const { visor, girar, esperar } = useRoleta();

    const sorteando = etapa === "embaralhando" || etapa === "aquecimento" || etapa === "sorteando";
    const naoSalvo = (sorteando || etapa === "concluido") && !salvo;

    // O resultado existe só nesta aba: avisa antes de fechar sem baixar.
    useEffect(() => {
        if (!naoSalvo) return;
        const avisar = (e: BeforeUnloadEvent) => {
            e.preventDefault();
            e.returnValue = "";
        };
        window.addEventListener("beforeunload", avisar);
        return () => window.removeEventListener("beforeunload", avisar);
    }, [naoSalvo]);

    async function entrar(evento: FormEvent) {
        evento.preventDefault();
        setErro("");
        try {
            const resposta = await fetch("/api/amigo-chocolate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ acao: "entrar", senha }),
            });
            if (!resposta.ok) {
                setErro((await resposta.json()).erro);
                return;
            }
            setSenha("");
            setEtapa("preparo");
        } catch {
            setErro("Não foi possível entrar. Verifique a conexão.");
        }
    }

    function adicionar(evento: FormEvent) {
        evento.preventDefault();
        const nome = novoNome.trim().replace(/\s+/g, " ");
        if (!nome) return;
        if (nomes.some((n) => n.toLocaleLowerCase("pt-BR") === nome.toLocaleLowerCase("pt-BR"))) {
            setErro(`${nome} já está na lista.`);
            return;
        }
        setErro("");
        setNomes([...nomes, nome]);
        setNovoNome("");
    }

    async function sortear() {
        let resultado: Sorteio;
        try {
            // O sorteio é feito aqui, uma única vez. Depois ele é apresentado na tela.
            resultado = criarSorteio(nomes);
            if (!validarSorteio(resultado, nomes).valido) throw new Error("O resultado não passou na validação.");
        } catch (e) {
            setErro(e instanceof Error ? e.message : "Não foi possível sortear.");
            return;
        }

        setErro("");
        setAviso("");
        setSalvo(false);
        setSorteio(resultado);
        setRevelados(0);
        setIndice(0);

        setEtapa("embaralhando");
        palco.current?.scrollIntoView({ block: "start" });
        await girar(nomes, null, [45, 0, 0]);

        setEtapa("aquecimento");
        await girar(nomes, null, [40, 18, 12]);
        await esperar(600);

        setEtapa("sorteando");
        for (let i = 0; i < nomes.length; i++) {
            setIndice(i);
            const quemTira = nomes[i];
            setRevelados(i);
            // no modo secreto a roleta para no presente, e não no nome sorteado
            const alvo = mostrar ? resultado[quemTira].amigo : SEGREDO;
            await girar(nomes.filter((n) => n !== quemTira), alvo, [14, 6, 5]);
            setRevelados(i + 1);
            await esperar(1600);
        }

        setTela({ width: window.innerWidth, height: window.innerHeight });
        setEtapa("concluido");
        palco.current?.scrollIntoView({ block: "start" });
    }

    function baixar() {
        const arquivo = new Blob([JSON.stringify(sorteio, null, 2) + "\n"], { type: "application/json" });
        const url = URL.createObjectURL(arquivo);
        const link = document.createElement("a");
        link.href = url;
        link.download = "sorteio.json";
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        setSalvo(true);
        setAviso("Arquivo sorteio.json baixado.");
    }

    async function copiar() {
        const lista = Object.entries(sorteio)
            .map(([nome, r]) => `${nome} → ${r.codigo}`)
            .join("\n");
        try {
            await navigator.clipboard.writeText(lista);
            setAviso("Códigos copiados. Envie a cada pessoa somente o código dela.");
        } catch {
            setAviso("O navegador não permitiu copiar. Os códigos estão no arquivo sorteio.json.");
        }
    }

    async function copiarSorteio() {
        try {
            // Em Base64, para os pares não ficarem legíveis ao colar na Vercel.
            // Não é criptografia: serve apenas para evitar a leitura sem querer.
            const bytes = new TextEncoder().encode(JSON.stringify(sorteio));
            await navigator.clipboard.writeText(btoa(String.fromCharCode(...bytes)));
            setAviso("Sorteio copiado. Cole na variável AMIGO_SORTEIO e guarde também o arquivo baixado.");
        } catch {
            setAviso("O navegador não permitiu copiar. Baixe o sorteio.json e copie o conteúdo dele.");
        }
    }

    function recomecar() {
        if (window.confirm("Um novo sorteio troca todos os pares e códigos. Continuar?")) {
            setSorteio({});
            setAviso("");
            setEtapa("preparo");
        }
    }

    if (etapa === "login") {
        return (
            <section className={`${cartao} mx-auto max-w-md`}>
                <p aria-hidden="true" className="text-center text-6xl">🎰</p>
                <h1 className="mt-2 text-center text-3xl font-bold">Organizar Amigo Chocolate</h1>
                <form onSubmit={entrar} className="mt-8 space-y-4">
                    <label className="block font-semibold">
                        Senha
                        <input type="password" required value={senha} onChange={(e) => setSenha(e.target.value)} className={`${campo} mt-2`} />
                    </label>
                    {erro && <p role="alert" className="rounded-xl bg-red-100 px-4 py-3 text-red-800">{erro}</p>}
                    <button type="submit" className={`${botao} w-full`}>Entrar</button>
                </form>
            </section>
        );
    }

    const validacao = etapa === "concluido" ? validarSorteio(sorteio, nomes) : null;
    const quemTira = nomes[indice];
    const jaSaiu = etapa === "sorteando" && revelados > indice;

    return (
        <section ref={palco} className={`${cartao} scroll-mt-4`}>
            {etapa === "concluido" && (
                <Confetti
                    width={tela.width}
                    height={tela.height}
                    numberOfPieces={500}
                    recycle={false}
                    style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 60 }}
                />
            )}

            <header className="text-center">
                <p aria-hidden="true" className="text-6xl">{etapa === "concluido" ? "🏆" : "🍫"}</p>
                <h1 className="mt-2 text-4xl font-bold">
                    {etapa === "concluido" ? "Sorteio Concluído" : "Amigo Chocolate"}
                </h1>
            </header>

            {etapa === "preparo" && (
                <div className="mx-auto mt-8 max-w-3xl">
                    <h2 className="text-2xl font-bold">Participantes ({nomes.length})</h2>
                    <ul className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-4">
                        {nomes.map((nome) => (
                            <li key={nome} className="flex items-center justify-between gap-2 rounded-2xl bg-[#fff3e4] py-2 pl-4 pr-2 font-semibold text-[#2b160c]">
                                <span className="truncate">{nome}</span>
                                <button
                                    type="button"
                                    aria-label={`Remover ${nome}`}
                                    onClick={() => setNomes(nomes.filter((n) => n !== nome))}
                                    className="h-8 w-8 shrink-0 cursor-pointer rounded-full text-xl text-[#7b4a2e] hover:bg-[#c8956d]/30"
                                >
                                    ×
                                </button>
                            </li>
                        ))}
                    </ul>
                    <form onSubmit={adicionar} className="mt-4 flex gap-2">
                        <input aria-label="Nome do novo participante" placeholder="Adicionar participante" maxLength={40} value={novoNome} onChange={(e) => setNovoNome(e.target.value)} className={campo} />
                        <button type="submit" className="cursor-pointer rounded-2xl border-2 border-[#f2c14e] px-5 font-bold hover:bg-white/10">Adicionar</button>
                    </form>
                    {erro && <p role="alert" className="mt-4 rounded-xl bg-red-100 px-4 py-3 text-red-800">{erro}</p>}
                    <label className="mt-8 flex cursor-pointer items-center gap-3">
                        <input type="checkbox" checked={mostrar} onChange={(e) => setMostrar(e.target.checked)} className="h-5 w-5 accent-[#f2c14e]" />
                        <span>Mostrar pares e códigos na tela</span>
                    </label>
                    <button type="button" onClick={sortear} disabled={nomes.length < MINIMO_PARTICIPANTES} className={`${botao} mt-4 w-full text-xl`}>
                        🎁 REALIZAR SORTEIO OFICIAL
                    </button>
                    <p className="mt-3 text-center text-sm text-[#fff3e4]/70">
                        O sorteio é calculado neste navegador, no momento do clique, e apresentado em seguida.
                    </p>
                </div>
            )}

            {(etapa === "embaralhando" || etapa === "aquecimento") && visor && (
                <div className="mx-auto mt-8 max-w-xl">
                    <p className="mb-5 text-center text-2xl font-bold">
                        {etapa === "embaralhando" ? "🍫 Embaralhando participantes..." : "🎰 Sorteando..."}
                    </p>
                    <Roleta visor={visor} />
                </div>
            )}

            {etapa === "sorteando" && visor && (
                <div className="mt-8 grid items-start gap-8 md:grid-cols-2">
                    <div className="md:sticky md:top-4">
                        <p aria-live="polite" className="mb-1 text-center text-2xl font-bold">
                            🎰 Sorteando para <span className="text-[#f2c14e]">{quemTira}</span>...
                        </p>
                        <p className="mb-5 text-center text-sm text-[#fff3e4]/70">{indice + 1} de {nomes.length}</p>
                        <Roleta visor={visor} />
                        <p aria-live="polite" className={`mt-4 min-h-14 rounded-2xl px-4 py-3 text-center text-2xl font-extrabold ${jaSaiu ? "animate-pulse bg-[#f2c14e] text-[#2b160c]" : ""}`}>
                            {jaSaiu ? (mostrar ? `✅ ${sorteio[quemTira].amigo}` : "✅ Sorteado em segredo") : ""}
                        </p>
                    </div>
                    <ol className="space-y-1.5">
                        {/* o mais recente aparece primeiro, para ficar visível na gravação */}
                        {nomes.slice(0, revelados).reverse().map((nome, i) => (
                            <li key={nome} className={`flex justify-between gap-3 rounded-xl px-4 py-2 ${i === 0 ? "bg-[#fff3e4] font-bold text-[#2b160c]" : "bg-white/10"}`}>
                                <span>{nome}</span>
                                <span>{mostrar ? `✅ ${sorteio[nome].amigo}` : `✅ ${SEGREDO} Segredo`}</span>
                            </li>
                        ))}
                    </ol>
                </div>
            )}

            {validacao && (
                <div className="mx-auto mt-8 max-w-3xl">
                    <ul className="grid gap-2 font-semibold md:grid-cols-2">
                        <li className="rounded-2xl bg-white/10 px-4 py-3">✅ Total de participantes: {validacao.participantes}</li>
                        <li className="rounded-2xl bg-white/10 px-4 py-3">✅ Total de combinações: {validacao.combinacoes}</li>
                        <li className="rounded-2xl bg-white/10 px-4 py-3">
                            {validacao.autoSorteios === 0 ? "✅ Nenhum auto-sorteio detectado" : "❌ Há auto-sorteio"}
                        </li>
                        <li className="rounded-2xl bg-white/10 px-4 py-3">
                            {validacao.valido ? "✅ Validação concluída" : "❌ Validação reprovada"}
                        </li>
                    </ul>

                    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
                        <button type="button" onClick={baixar} className={botao}>💾 Baixar sorteio.json</button>
                        <button type="button" onClick={copiar} className={botao}>📋 Copiar códigos</button>
                        <button type="button" onClick={copiarSorteio} className={botao}>🔐 Copiar para a Vercel</button>
                    </div>
                    <p role="status" className="mt-3 min-h-6 text-center">{aviso}</p>

                    {!mostrar && (
                        <p className="mt-4 rounded-3xl bg-white/10 px-4 py-6 text-center text-lg font-semibold">
                            🤫 Pares e códigos ocultos nesta tela.
                        </p>
                    )}

                    {mostrar && <div className="mt-4 overflow-x-auto rounded-3xl bg-[#fff3e4] text-[#2b160c]">
                        <table className="w-full text-left">
                            <thead className="bg-[#c8956d]/30">
                                <tr>
                                    <th className="px-4 py-3">Participante</th>
                                    <th className="px-4 py-3">Amigo sorteado</th>
                                    <th className="px-4 py-3">Código</th>
                                </tr>
                            </thead>
                            <tbody>
                                {Object.entries(sorteio).map(([nome, r]) => (
                                    <tr key={nome} className="border-t border-[#c8956d]/30">
                                        <td className="px-4 py-2 font-semibold">{nome}</td>
                                        <td className="px-4 py-2">→ {r.amigo}</td>
                                        <td className="px-4 py-2 font-mono">{r.codigo}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>}

                    <button type="button" onClick={recomecar} className="mx-auto mt-6 block cursor-pointer underline underline-offset-4">
                        Fazer outro sorteio
                    </button>
                </div>
            )}
        </section>
    );
}
