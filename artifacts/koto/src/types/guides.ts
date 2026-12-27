/**
 * Editorial content: the long-form guides at /guias/:slug and the guidance block below each hub's
 * tool. The text is product copy, in pt-BR; the shape is plain data so the page components stay
 * dumb and the prerender at build time sees exactly what a reader sees.
 */

export type GuideBlock =
  | { kind: 'paragraph'; text: string }
  | { kind: 'list'; items: string[]; ordered?: boolean }
  | { kind: 'table'; caption?: string; head: string[]; rows: string[][] }
  | { kind: 'callout'; title: string; text: string };

export interface GuideSection {
  heading: string;
  blocks: GuideBlock[];
}

export interface GuideLink {
  href: string;
  label: string;
}

export interface Guide {
  slug: string;
  title: string;
  /** Meta description: one sentence, 120 to 160 characters. */
  description: string;
  /** Two or three sentences shown on the /guias index. */
  summary: string;
  /** ISO date of the last content change, shown as "Atualizado em". */
  updatedAt: string;
  /** Opening paragraphs, before the first heading. */
  intro: string[];
  sections: GuideSection[];
  /** Internal links to the tools that practise what the guide teaches. */
  practice: GuideLink[];
  /** External references a reader can check; empty when the guide states no outside fact. */
  sources: GuideLink[];
}

/** A text that the installed app says in other words than the site, or one for both. */
export type SaidByPlatform = string | { site: string; app: string };

/** The guidance block below a hub's tool: how to use it, tips for Brazilians, and a FAQ. */
export interface HubGuide {
  howTo: { heading: string; steps: SaidByPlatform[] };
  tips: { heading: string; items: { term: string; text: string }[] };
  faq: { question: string; answer: SaidByPlatform }[];
  /** The guide that goes deeper, linked at the end of the block. */
  readMore?: GuideLink;
}
