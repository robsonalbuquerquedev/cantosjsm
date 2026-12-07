import type { MetadataRoute } from "next";
import { CELEBRATIONS } from "@/lib/celebracoes";
import { DEVOTIONAL } from "@/lib/devocionais";
import { STORIES } from "@/lib/historias-santos";
import { SEASONS } from "@/lib/liturgia";
import { MASS_ORDER } from "@/lib/partes";
import { formacaoData } from "@/data/formacaoData";
import { CELEBRACOES } from "@/lib/leituras";

const baseUrl = "https://cantosjsm.com.br";

type Entry = MetadataRoute.Sitemap[number];

const entry = (path: string, priority: number, lastModified?: Date): Entry => ({
    url: path === "" ? baseUrl : `${baseUrl}/${path.replace(/^\//, "")}`,
    priority,
    ...(lastModified ? { lastModified } : {}),
});

/**
 * Tudo o que tem página própria entra aqui sem precisar de edição manual:
 * tempos, partes da Missa, cantos devocionais, formação, celebrações, leituras e histórias de santos.
 * Só se informa lastModified quando há uma data real (as histórias de santos têm).
 */
export default function sitemap(): MetadataRoute.Sitemap {
    const institucionais = [
        "",
        "sobre",
        "contato",
        "agradecimentos",
        "agenda-jsm",
        "guia-liturgico",
        "guia-do-rosario",
        "politica-de-privacidade",
        "termos-de-uso",
    ];

    const tempos = Object.keys(SEASONS);
    const partes = tempos.flatMap((tempo) => MASS_ORDER.map((parte) => `${tempo}/${parte}`));
    const devocionais = Object.values(DEVOTIONAL).map((d) => d.href);

    // Temas de formação ativos (o índice e os artigos); só os que têm href.
    const formacao = formacaoData.filter((item) => item.status === "active" && item.href).map((item) => item.href!);

    const celebracoes = CELEBRATIONS.map((c) => `celebracoes/${c.slug}`);
    const leituras = CELEBRACOES.map((c) => `liturgia-diaria/${c.slug}`);
    const santos = Object.entries(STORIES).map(([slug, story]) => ({
        path: `formacao-liturgica/historias-dos-santos/${slug}`,
        updated: new Date(story.updated),
    }));

    const entries: Entry[] = [
        ...institucionais.map((rota) => entry(rota, rota === "" ? 1.0 : 0.8)),
        entry("liturgia-diaria", 0.9),
        entry("formacao-liturgica", 0.8),
        ...tempos.map((tempo) => entry(tempo, 0.9)),
        ...partes.map((rota) => entry(rota, 0.7)),
        ...devocionais.map((rota) => entry(rota, 0.7)),
        ...formacao.map((rota) => entry(rota, 0.7)),
        ...leituras.map((rota) => entry(rota, 0.7)),
        ...celebracoes.map((rota) => entry(rota, 0.6)),
        entry("formacao-liturgica/historias-dos-santos", 0.7),
        ...santos.map((s) => entry(s.path, 0.6, s.updated)),
    ];

    // Sem URLs repetidas (o mesmo link pode vir de mais de uma lista acima).
    const seen = new Set<string>();
    return entries.filter((e) => (seen.has(e.url) ? false : (seen.add(e.url), true)));
}