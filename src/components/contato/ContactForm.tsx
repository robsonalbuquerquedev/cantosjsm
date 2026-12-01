"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";

const formId = "00e62b2eb50670b440cf470c86da243f";

const subjects = [
    { value: "Sugestão de canto", hint: "Nome do canto, momento da Missa e, se tiver, a letra ou um link" },
    { value: "Correção no site", hint: "Em qual página está e o que precisa mudar" },
    { value: "Opinião sobre o CantosJSM", hint: "O que ajudou e o que pode melhorar" },
    { value: "Outro assunto", hint: "Escreva sua mensagem" },
];

const title = "font-[family-name:var(--font-titulo)]";
const field =
    "mt-1.5 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-base text-gray-900 placeholder:text-gray-500 focus:border-amber-600 focus:outline-2 focus:outline-amber-600";
const button =
    "flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3 font-semibold text-gray-900 transition-colors hover:bg-amber-300 disabled:cursor-wait disabled:opacity-70";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
    const [status, setStatus] = useState<Status>("idle");
    const [subject, setSubject] = useState(subjects[0].value);
    const successRef = useRef<HTMLHeadingElement>(null);

    // Leva o foco à confirmação, para quem usa teclado ou leitor de tela.
    useEffect(() => {
        if (status === "sent") successRef.current?.focus();
    }, [status]);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const data = new FormData(event.currentTarget);

        // Campo invisível: só robôs preenchem.
        if (data.get("_honey")) {
            setStatus("sent");
            return;
        }

        setStatus("sending");
        data.set("_subject", `CantosJSM: ${subject}`);

        try {
            const response = await fetch(`https://formsubmit.co/ajax/${formId}`, {
                method: "POST",
                headers: { Accept: "application/json" },
                body: data,
                signal: AbortSignal.timeout(20000),
            });
            const result = await response.json().catch(() => null);
            // O serviço pode responder 200 e ainda assim recusar o envio.
            const accepted = response.ok && String(result?.success) !== "false";
            setStatus(accepted ? "sent" : "error");
        } catch {
            setStatus("error");
        }
    }

    if (status === "sent") {
        return (
            <div className="flex h-full flex-col items-start justify-center gap-4">
                <h2 ref={successRef} tabIndex={-1} className={`${title} text-3xl font-bold text-gray-900`}>
                    Mensagem enviada
                </h2>
                <p className="text-lg text-gray-700">Obrigado por ajudar a construir o CantosJSM! 🌟</p>
                <button type="button" onClick={() => setStatus("idle")} className={`${button} sm:w-auto`}>
                    Enviar outra mensagem
                </button>
            </div>
        );
    }

    return (
        <>
            <h2 className={`${title} text-3xl font-bold text-gray-900`}>Envie sua mensagem</h2>

            {/* action e method garantem o envio mesmo antes de o JavaScript carregar */}
            <form
                action={`https://formsubmit.co/${formId}`}
                method="POST"
                onSubmit={handleSubmit}
                className="mt-6 space-y-5"
            >
                <input type="hidden" name="_template" value="table" />
                <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

                <label className="block font-semibold text-gray-900">
                    Seu nome
                    <input type="text" name="nome" required autoComplete="name" className={`${field} font-normal`} />
                </label>

                <label className="block font-semibold text-gray-900">
                    Seu e-mail
                    <input type="email" name="email" required autoComplete="email" className={`${field} font-normal`} />
                </label>

                <label className="block font-semibold text-gray-900">
                    Assunto
                    <select
                        name="assunto"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className={`${field} font-normal`}
                    >
                        {subjects.map((s) => (
                            <option key={s.value}>{s.value}</option>
                        ))}
                    </select>
                </label>

                <label className="block font-semibold text-gray-900">
                    Mensagem
                    <textarea
                        name="mensagem"
                        rows={6}
                        required
                        placeholder={subjects.find((s) => s.value === subject)?.hint}
                        className={`${field} font-normal`}
                    />
                </label>

                {status === "error" && (
                    <p role="alert" className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-red-800">
                        Não conseguimos confirmar o envio. Seu texto continua aqui: confira a internet e tente de novo, ou
                        fale com a gente pelo Instagram.
                    </p>
                )}

                <button type="submit" disabled={status === "sending"} className={button}>
                    {status === "sending" ? (
                        <>
                            <Loader2 className="animate-spin" size={18} aria-hidden="true" />
                            Enviando...
                        </>
                    ) : (
                        "Enviar mensagem"
                    )}
                </button>

                <p className="text-sm text-gray-600">
                    Seus dados são enviados pelo serviço FormSubmit para que possamos ler e responder. Veja a{" "}
                    <Link href="/politica-de-privacidade" className="underline underline-offset-4 hover:text-amber-700">
                        Política de Privacidade
                    </Link>
                    .
                </p>
            </form>
        </>
    );
}
