import type { SaintStory } from "./types";
import { cecilia } from "./cecilia";
import { francisco } from "./francisco-de-assis";

/**
 * Registro das histórias aprofundadas.
 *
 * Para publicar a história de outro santo:
 *   1. Confirme que ele existe em SAINTS (lib/santos.ts) e anote o slug.
 *   2. Crie lib/historias-santos/<slug>.ts exportando um SaintStory.
 *   3. Importe e registre abaixo, com o mesmo slug.
 * A página, o link na lista e o sitemap passam a existir sozinhos.
 */
export const STORIES: Record<string, SaintStory> = {
    "francisco-de-assis": francisco,
    cecilia,
};

export const storyOf = (slug: string): SaintStory | undefined => STORIES[slug];
export const hasStory = (slug: string) => slug in STORIES;
export type { SaintStory, StoryChapter } from "./types";
