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
  /** The two short lines of the big hero headline. */
  heroLines: [string, string];
  /** The intro line under the hero photo. */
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

/** A big number in the About section, with a small caption under it. */
export interface Stat {
  value: string;
  caption: string;
}

/**
 * One row of the Experience list. Roles and dates come only from the stream
 * masters and the jukebox; `line` is drawn from one of their lines.
 */
export interface ExperienceEntry {
  id: string;
  role: string;
  org: string;
  /** One short line, drawn from a master or jukebox line. No new claims. */
  line: string;
  /** The large date range shown on the right, e.g. '2022 – 2025'. */
  years: string;
  /** The exact dates, as the masters give them. */
  dates: string;
}

/** A small outlined label, then a title on the left and a blurb on the right. */
export interface SectionHeader {
  label: string;
  title: string;
  blurb: string;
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

/** Text-only organisation pills under the hero. No brand logos (ADR 0004). */
export const organisations: string[] = [
  'University of Chicago',
  'HERE Technologies',
  'Unilever',
  'The Coca-Cola Company',
];

/** Section headers. DRAFT. */
export const sections: Record<'about' | 'experience' | 'work', SectionHeader> = {
  about: {
    label: 'About',
    title: 'Three years growing consumer brands, now building with data and AI.',
    blurb: 'MS in Applied Data Science at the University of Chicago, expected December 2026.',
  },
  experience: {
    label: 'Experience',
    title: 'Where I have worked and studied.',
    blurb:
      'From brand management at Unilever to data science and AI engineering at HERE Technologies.',
  },
  work: {
    label: 'Work',
    title: 'Selected projects.',
    blurb: 'Each card will open a one-screen case study. The case studies are on the way.',
  },
};

/** About-section numbers. Sourced facts only; no dollar figures (decision 34). */
export const stats: Stat[] = [
  { value: '1st of 13', caption: 'teams at the HERE Technologies Chicago hackathon' },
  {
    value: '15%',
    caption: 'revenue growth across the Lipton portfolio, informed by A/B pricing experiments',
  },
  {
    value: '2.9x',
    caption:
      'faster time-to-first-token (104s to 36s) with multi-agent pipeline prefetching and local LLM inference',
  },
  { value: '3 yrs', caption: 'in brand management at Lipton / Unilever Tea' },
];

/** Experience rows, most recent first. */
export const experience: ExperienceEntry[] = [
  {
    id: 'here',
    role: 'Data Science / AI Engineering Intern',
    org: 'HERE Technologies',
    line: 'Building an automated pipeline that maps school-zone boundaries from school locations, road network and sign data, sending only low-confidence cases to human review.',
    years: '2026 – Now',
    dates: 'Mar 2026 – Present',
  },
  {
    id: 'coca-cola',
    role: 'Marketing Data Analyst Intern, Brand Management',
    org: 'The Coca-Cola Company',
    line: 'Diagnosed what held back each brand, a distribution shortfall for Gold Peak in Western RTD tea and an awareness gap for Topo Chico in New York, and presented recommendations to brand leadership.',
    years: '2026',
    dates: 'Jun 2026 – Jul 2026',
  },
  {
    id: 'uchicago',
    role: 'MS in Applied Data Science',
    org: 'The University of Chicago',
    line: 'Data Science Institute Merit Scholarship. Coursework in machine learning, deep learning, generative AI (LLMs, RAG, AI agents) and causal methods.',
    years: '2025 – 2026',
    dates: 'Aug 2025 – Dec 2026 (expected)',
  },
  {
    id: 'lipton',
    role: 'Assistant Brand Manager',
    org: 'Lipton Teas & Infusions (Unilever Tea)',
    line: 'Led the Lipton Green Tea relaunch across the full marketing mix, then repositioned Brooke Bond Supreme from a rural-focused brand to a national player.',
    years: '2022 – 2025',
    dates: 'Aug 2022 – Aug 2025',
  },
];

/**
 * The four planned version 1 projects (decision 8). They are stand-ins until
 * the real cards and Case Studies arrive in a later ticket: no image, no link,
 * and `placeholder: true` so they cannot ship unnoticed.
 * The Job-hunt system appears only in the AI View (ADR 0003), not here.
 */
export const projects: ProjectCard[] = [
  {
    id: 'prefetching',
    title: 'Multi-Agent Pipeline Prefetching',
    oneLine:
      'Co-built a multi-agent pipeline in which agents share one cached document prefix instead of re-reading it.',
    metric: '2.9x',
    tags: ['Multi-agent', 'Local LLM inference'],
    placeholder: true,
  },
  {
    id: 'here',
    title: 'HERE Technologies',
    oneLine:
      'An agentic AI workflow that turns city ordinance PDFs into structured school-zone rules.',
    metric: '1st of 13',
    tags: ['Agentic AI', 'Hackathon'],
    placeholder: true,
  },
  {
    id: 'lipton',
    title: 'Lipton / Unilever',
    oneLine:
      'A/B pricing experiments informed 15% revenue growth across the Lipton portfolio.',
    metric: '15%',
    tags: ['A/B testing', 'Brand management'],
    placeholder: true,
  },
  {
    id: 'river',
    title: 'River Water Quality',
    oneLine:
      'Predicted river water quality in South Africa with XGBoost on 80+ engineered satellite and climate features.',
    metric: 'R² 0.75',
    tags: ['XGBoost', 'Satellite data'],
    placeholder: true,
  },
];

const defaultView: View = {
  heroLines: ['Data, AI', 'and Growth'],
  headline:
    'Data science and AI engineering, grounded in three years of growing consumer brands.',
  about: [
    "I'm completing an MS in Applied Data Science at the University of Chicago (expected December 2026) and work as a Data Science / AI Engineering Intern at HERE Technologies, where I won the Chicago hackathon, first of 13 teams, with an agentic AI workflow that turns city ordinance PDFs into structured school-zone rules. Before that I spent three years as an Assistant Brand Manager at Lipton Teas & Infusions (Unilever Tea), where A/B pricing experiments informed 15% revenue growth across the portfolio and a Difference-in-Differences model measured what a consumer campaign actually added. In summer 2026 I worked on Topo Chico and Gold Peak in brand management at The Coca-Cola Company.",
  ],
  cardOrder: ['prefetching', 'here', 'lipton', 'river'],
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
