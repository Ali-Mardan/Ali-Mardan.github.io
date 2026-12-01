/**
 * All page text and Project Cards live here, not in the markup.
 *
 * DRAFT (decision 15): every string in this file is a draft until Ali has
 * edited and Approved it.
 *
 * Views (ADR 0001) are not built yet. When they are, each Stream gets an
 * entry in `views` under its `?for=` key (marketing, pm, ds, ai) with its own
 * headline, about paragraph and card order; Project Cards that fit that
 * Stream poorly go in `otherWork`. An unknown or missing key falls back to
 * the Default View. The `?for=` names must never change once links are sent.
 */

/** `default` plus the `?for=` values from ADR 0001. Never rename these. */
export type ViewKey = 'default' | 'marketing' | 'pm' | 'ds' | 'ai';

export interface ProjectCard {
  /** Stable id used by `cardOrder` / `otherWork`. */
  id: string;
  title: string;
  /** One line on the problem and the result. */
  oneLine: string;
  /** The headline metric, e.g. "2.9x faster". */
  metric: string;
  tags: string[];
  /** One image per card. Omitted until the asset is cleared. */
  image?: { src: string; alt: string };
  /** Link to the card's Case Study page. */
  href?: string;
  /** Marks a stand-in card so it can never ship by accident unnoticed. */
  placeholder?: boolean;
}

export interface View {
  headline: string;
  /** The short about paragraph(s). */
  about: string[];
  /** Project Card ids, in display order, for the main section. */
  cardOrder: string[];
  /** Project Card ids ranked into the Other Work row. Nothing is hidden. */
  otherWork: string[];
}

export interface ContactLink {
  label: string;
  href: string;
}

export const person = {
  name: 'Ali Mardan',
  location: 'Chicago, IL',
  /** Short description for search results and link previews. DRAFT. */
  description:
    'Ali Mardan: data science, AI engineering and brand growth. MS in Applied Data Science, University of Chicago.',
  /**
   * Headshot slot (decision 11). Ali supplies the photo in a later ticket;
   * put it in /public and set { src: '/headshot.jpg', alt: '...' } here.
   */
  headshot: null as { src: string; alt: string } | null,
};

/**
 * The email is kept in parts and assembled in the browser, so the page
 * source never holds the plain address or a mailto link (decision 12).
 */
export const emailParts = {
  user: ['ams', 'naqvi'],
  domain: ['gmail', 'com'],
};

export const contactLinks: ContactLink[] = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ali-mardan/' },
  { label: 'GitHub', href: 'https://github.com/Ali-Mardan' },
];

export const projects: ProjectCard[] = [
  {
    id: 'placeholder',
    title: 'Project title',
    oneLine:
      'Placeholder Project Card. The real cards and their Case Studies arrive in a later ticket.',
    metric: 'Headline metric',
    tags: ['Tag one', 'Tag two'],
    placeholder: true,
  },
];

const defaultView: View = {
  headline:
    'Data science and AI engineering, grounded in three years of growing consumer brands.',
  about: [
    "I'm completing an MS in Applied Data Science at the University of Chicago (expected December 2026) and work as a Data Science / AI Engineering Intern at HERE Technologies, where I won the Chicago hackathon, first of 13 teams, with an agentic AI workflow that turns city ordinance PDFs into structured school-zone rules. Before that I spent three years as an Assistant Brand Manager at Lipton Teas & Infusions (Unilever Tea), where A/B pricing experiments informed 15% revenue growth across the portfolio and a Difference-in-Differences model measured what a consumer campaign actually added. In summer 2026 I worked on Topo Chico and Gold Peak in brand management at The Coca-Cola Company.",
  ],
  cardOrder: ['placeholder'],
  otherWork: [],
};

export const views: { default: View } & Partial<Record<Exclude<ViewKey, 'default'>, View>> = {
  default: defaultView,
};

/** The View for a `?for=` value; anything unknown gets the Default View. */
export function getView(key?: string | null): View {
  if (key && key !== 'default' && Object.hasOwn(views, key)) {
    return views[key as Exclude<ViewKey, 'default'>] ?? views.default;
  }
  return views.default;
}

function byId(id: string): ProjectCard {
  const card = projects.find((p) => p.id === id);
  if (!card) throw new Error(`site.ts: no Project Card with id "${id}"`);
  return card;
}

/** The View's Project Cards, split into the main list and Other Work. */
export function cardsFor(view: View): { main: ProjectCard[]; other: ProjectCard[] } {
  return { main: view.cardOrder.map(byId), other: view.otherWork.map(byId) };
}
