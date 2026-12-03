export interface StoryChapter {
    /** Usado como âncora (#id) no índice da página. */
    id: string;
    title: string;
    /** Ex.: "1181–1205". */
    years?: string;
    paragraphs: string[];
}

export interface SaintStory {
    /** Descrição para buscadores e redes sociais (até ~160 caracteres). */
    description: string;
    /** Parágrafo de abertura. */
    lead: string;
    /** Ficha rápida: nascimento, morte, canonização, padroeiro de... */
    facts: { label: string; value: string }[];
    chapters: StoryChapter[];
    timeline: { when: string; text: string }[];
    /** O que ficou: ordens, padroados, influência. */
    legacy: string[];
    /** Ligação com cantos e com o site. */
    music: { text: string; href?: string; link?: string }[];
    sources: { title: string; url?: string }[];
    /** Última revisão do texto (AAAA-MM-DD). */
    updated: string;
}
