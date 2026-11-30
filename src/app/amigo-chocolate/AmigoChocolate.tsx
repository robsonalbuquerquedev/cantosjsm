"use client";

import { FormEvent, useEffect, useState } from "react";
import Confetti from "react-confetti";
import Roleta from "@/components/amigo-chocolate/Roleta";
import { useRoleta } from "@/lib/amigo-chocolate/useRoleta";

const CHAVE = "amigo-chocolate";

type Etapa = "carregando" | "formulario" | "roleta" | "presente" | "revelando" | "resultado";

// O armazenamento pode estar bloqueado (aba anônima, por exemplo).
const memoria = {
    ler(): { nome: string; codigo: string } | null {
        try {
            const salvo = JSON.parse(localStorage.getItem(CHAVE) ?? "null");
            return typeof salvo?.nome === "string" && typeof salvo?.codigo === "string" ? salvo : null;
        } catch {
            return null;
        }
    },
    salvar(nome: string, codigo: string) {
        try {
            localStorage.setItem(CHAVE, JSON.stringify({ nome, codigo }));
        } catch {}
    },
    limpar() {
        try {
            localStorage.removeItem(CHAVE);
        } catch {}
    },
};

async function consultar(nome: string, codigo: string) {
    try {
        const resposta = await fetch("/api/amigo-chocolate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ acao: "consultar", nome, codigo }),
        });
        const dados = await resposta.json();
        return { status: resposta.status, amigo: dados.amigo as string | undefined, erro: dados.erro as string | undefined };
    } catch {
        return { status: 0, amigo: undefined, erro: "Sem conexão. Verifique a internet e tente de novo." };
    }
}

const campo =
    "mt-2 w-full rounded-2xl border-2 border-[#c8956d]/60 bg-[#fff3e4] px-4 py-3 text-lg text-[#2b160c] focus:border-[#f2c14e]";
const botao =
    "w-full cursor-pointer rounded-2xl bg-[#f2c14e] px-6 py-4 text-lg font-bold text-[#2b160c] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#ffd36b] disabled:cursor-wait disabled:opacity-60";

export default function AmigoChocolate({ nomes }: { nomes: string[] }) {
    const [etapa, setEtapa] = useState<Etapa>("carregando");
    const [nome, setNome] = useState("");
    const [codigo, setCodigo] = useState("");
    const [amigo, setAmigo] = useState("");
    const [erro, setErro] = useState("");
    const [enviando, setEnviando] = useState(false);
    const [festa, setFesta] = useState(false);
    const [tela, setTela] = useState({ width: 0, height: 0 });
    const { visor, girar, esperar } = useRoleta();

    // Quem já consultou vê o resultado direto, depois de o código ser validado de novo.
    useEffect(() => {
        let ativo = true;
        const salvo = memoria.ler();

        (async () => {
            const resposta = salvo ? await consultar(salvo.nome, salvo.codigo) : null;
            if (!ativo) return;

            if (salvo && resposta) {
                setNome(salvo.nome);
                setCodigo(salvo.codigo);
                if (resposta.amigo) {
                    setAmigo(resposta.amigo);
                    setEtapa("resultado");
                    return;
                }
                if (resposta.status === 401) memoria.limpar();
                setErro(resposta.erro ?? "");
            }
            setEtapa("formulario");
        })();

        return () => {
            ativo = false;
        };
    }, []);

    useEffect(() => {
        if (!festa) return;
        const medir = () => setTela({ width: window.innerWidth, height: window.innerHeight });
        medir();
        window.addEventListener("resize", medir);
        return () => window.removeEventListener("resize", medir);
    }, [festa]);

    async function descobrir(evento: FormEvent) {
        evento.preventDefault();
        setErro("");
        setEnviando(true);
        const resposta = await consultar(nome, codigo);
        setEnviando(false);

        if (!resposta.amigo) {
            setErro(resposta.erro ?? "Não foi possível consultar.");
            return;
        }

        memoria.salvar(nome, codigo);
        setAmigo(resposta.amigo);
        setEtapa("roleta");
        await girar(nomes.filter((n) => n !== nome), resposta.amigo, [35, 15, 12]);
        setEtapa("presente");
        await esperar(1400);
        setEtapa("revelando");
        await esperar(1800);
        setEtapa("resultado");
        setFesta(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    }

    function limpar() {
        memoria.limpar();
        setNome("");
        setCodigo("");
        setAmigo("");
        setErro("");
        setFesta(false);
        setEtapa("formulario");
    }

    return (
        <section className="mx-auto max-w-lg rounded-[2rem] bg-gradient-to-b from-[#6b3a22] to-[#2b160c] p-6 text-[#fff3e4] shadow-2xl md:p-10">
            {festa && (
                <Confetti
                    width={tela.width}
                    height={tela.height}
                    numberOfPieces={450}
                    recycle={false}
                    style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 60 }}
                />
            )}

            <header className="text-center">
                <p aria-hidden="true" className="text-6xl">🍫</p>
                <h1 className="mt-2 text-4xl font-bold">Amigo Chocolate</h1>
            </header>

            <div className="mt-8" aria-live="polite">
                {etapa === "carregando" && <p className="py-10 text-center text-lg">Carregando...</p>}

                {etapa === "formulario" &&
                    (nomes.length === 0 ? (
                        <p className="py-6 text-center text-lg">
                            O sorteio ainda não foi publicado. Volte depois do aviso do organizador.
                        </p>
                    ) : (
                        <form onSubmit={descobrir} className="space-y-5">
                            <label className="block font-semibold">
                                Seu nome
                                <select required value={nome} onChange={(e) => setNome(e.target.value)} className={campo}>
                                    <option value="">Selecione</option>
                                    {nomes.map((n) => (
                                        <option key={n}>{n}</option>
                                    ))}
                                </select>
                            </label>
                            <label className="block font-semibold">
                                Código secreto
                                <input
                                    required
                                    value={codigo}
                                    onChange={(e) => setCodigo(e.target.value.toUpperCase().trim())}
                                    maxLength={8}
                                    autoComplete="off"
                                    spellCheck={false}
                                    placeholder="8 caracteres"
                                    className={`${campo} font-mono tracking-widest placeholder:tracking-normal`}
                                />
                            </label>
                            {erro && (
                                <p role="alert" className="rounded-xl bg-red-100 px-4 py-3 font-medium text-red-800">
                                    {erro}
                                </p>
                            )}
                            <button type="submit" disabled={enviando} className={botao}>
                                {enviando ? "Conferindo..." : "Descobrir meu amigo chocolate"}
                            </button>
                        </form>
                    ))}

                {etapa === "roleta" && visor && <Roleta visor={visor} />}

                {etapa === "presente" && <p className="animate-bounce py-12 text-center text-8xl">🎁</p>}

                {etapa === "revelando" && (
                    <p className="animate-pulse py-16 text-center text-3xl font-extrabold text-[#f2c14e]">REVELANDO...</p>
                )}

                {etapa === "resultado" && (
                    <div className="text-center">
                        <p aria-hidden="true" className="text-6xl">🎁</p>
                        <p className="mt-4 text-lg">Seu amigo chocolate é:</p>
                        <p className="mt-3 break-words rounded-3xl border-4 border-[#f2c14e] bg-[#fff3e4] px-4 py-6 text-4xl font-extrabold uppercase text-[#2b160c]">
                            {amigo}
                        </p>
                        <p className="mt-6 text-2xl font-bold">🤫 Guarde segredo!</p>
                        <p className="mt-1 text-[#fff3e4]/80">Não conte para ninguém quem você tirou.</p>
                        <button type="button" onClick={limpar} className={`${botao} mt-8`}>
                            Limpar resultado
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
}
