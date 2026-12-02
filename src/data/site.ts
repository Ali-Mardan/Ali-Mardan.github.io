/**
 * All page text and Project Cards live here, not in the markup.
 *
 * DRAFT (decision 15): every string in this file is a draft until Ali has
 * edited and Approved it.
 *
 * Views (ADR 0001): each View has an entry in `views` under its `?for=` key
 * with its own headline, about paragraph and card order; Project Cards that
 * fit that View poorly go in `otherWork`. Only `openworks` (ADR 0005) is built
 * so far; the four Stream Views (marketing, pm, ds, ai) come in ticket 06 and
 * only need an entry in `views`. An unknown or missing key falls back to the
 * Default View. The `?for=` names must never change once links are sent.
 */

/**
 * `default` plus the `?for=` values from ADR 0001 and ADR 0005 (`openworks`).
 * Never rename these: links with them have been sent in applications.
 */
export type ViewKey = 'default' | 'marketing' | 'pm' | 'ds' | 'ai' | 'openworks';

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

/** One image file in public/, with its own pixel size. */
export interface SiteImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

/**
 * The one figure on a Case Study: a before-and-after pair, a single image, a
 * short Process Diagram drawn as numbered steps (no image file needed), or
 * plots, each with its own caption, stacked under the result.
 */
export type CaseStudyFigure =
  | { kind: 'before-after'; before: SiteImage; after: SiteImage; caption: string }
  | { kind: 'image'; image: SiteImage; caption: string }
  | { kind: 'steps'; steps: string[]; caption: string }
  | { kind: 'images'; images: { image: SiteImage; caption: string }[] };

/** A short titled paragraph after 'What I did', e.g. a caveat on the result. */
export interface CaseStudyNote {
  heading: string;
  text: string;
  links?: ContactLink[];
}

/**
 * A one-screen Case Study page at `/work/<slug>/` (decision 7): problem, what
 * was done, result, Ali's role, stack and links. Its Project Card's `href`
 * points here.
 */
export interface CaseStudy {
  /** The URL segment: the page lives at `/work/<slug>/`. Never rename once linked. */
  slug: string;
  /** The id of the Project Card that links to this page. */
  cardId: string;
  title: string;
  /** Small mono line above the title, e.g. 'WildHacks, Apr 2026'. */
  kicker: string;
  /** Shown as a badge beside the kicker, e.g. 'Hackathon prototype'. */
  badge?: string;
  /** One sentence under the title; also the page's meta description. */
  summary: string;
  problem: string;
  /** Heading over `did`; 'What I did' unless the work was a team's. */
  didHeading?: string;
  /** What was done, one step per item. */
  did: string[];
  /** Short paragraphs after `did`, e.g. what the result depends on. */
  notes?: CaseStudyNote[];
  /** The result as big numbers with captions. */
  results: Stat[];
  role: string;
  stack: string[];
  links: ContactLink[];
  figure?: CaseStudyFigure;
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

/** One logo in the row under the hero. */
export interface Organisation {
  name: string;
  /** A file in public/logos/. Width and height are the file's own. */
  logo: { src: string; width: number; height: number };
  /** Display height in px. */
  displayHeight: number;
}

/** One polaroid in the photo strip. */
export interface PhotoStripItem {
  /** A file in public/photos/, e.g. '/photos/hackathon.jpg'. Unset until Ali adds it. */
  src?: string;
  alt: string;
  /** Handwritten caption under the photo. */
  caption: string;
  /** True while the frame shows the 'photo coming' stand-in. */
  placeholder: boolean;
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

/**
 * The logo row under the hero. Ali chose real logos, grey until hover or
 * focus, in the second design pass (2026-12-01), replacing the text-only
 * pills of ADR 0004. The files are from Wikimedia Commons; each source is in
 * public/logos/SOURCES.md. `height` is the display height in px, set per logo
 * so the four read at about the same visual weight.
 */
export const organisations: Organisation[] = [
  {
    name: 'The University of Chicago',
    logo: { src: '/logos/uchicago.svg', width: 250, height: 63 },
    displayHeight: 34,
  },
  {
    name: 'HERE Technologies',
    logo: { src: '/logos/here.svg', width: 90, height: 82 },
    displayHeight: 58,
  },
  {
    name: 'Unilever',
    logo: { src: '/logos/unilever.svg', width: 1000, height: 214 },
    displayHeight: 34,
  },
  {
    name: 'The Coca-Cola Company',
    logo: { src: '/logos/coca-cola.svg', width: 615, height: 193 },
    displayHeight: 38,
  },
];

/**
 * The polaroid photo strip. Every frame is a placeholder until Ali drops a
 * photo into public/photos/ and sets `src` (and a real `alt`), then sets
 * `placeholder` to false. The captions say what each photo should be. DRAFT.
 */
export const photoStrip: PhotoStripItem[] = [
  { caption: 'HERE hackathon win, Chicago', alt: 'HERE hackathon win, Chicago', placeholder: true },
  { caption: 'Coca-Cola summer, 2026', alt: 'Coca-Cola summer, 2026', placeholder: true },
  { caption: 'UChicago', alt: 'UChicago', placeholder: true },
  { caption: 'Lipton campaign shoot', alt: 'Lipton campaign shoot', placeholder: true },
  { caption: 'Chicago', alt: 'Chicago', placeholder: true },
  { caption: 'Hackathon team', alt: 'Hackathon team', placeholder: true },
];

/**
 * The handwritten notes beside the hand-drawn marks. Decorative only (the
 * markup hides them from screen readers); each restates an existing string,
 * never a new claim. DRAFT.
 */
export const notes = {
  /** Beside the headshot slot, pointing at it. */
  headshot: "that's me",
  /** Beside the stat whose value is `stat.value`. */
  stat: { value: '1st of 13', text: 'out of 13 teams!' },
  /** Under the circled metric on the Project Card with id `card.id`. */
  card: { id: 'prefetching', text: '104s → 36s' },
};

/** Section headers. DRAFT. */
export const sections: Record<'about' | 'photos' | 'experience' | 'work', SectionHeader> = {
  about: {
    label: 'About',
    title: 'Three years growing consumer brands, now building with data and AI.',
    blurb: 'MS in Applied Data Science at the University of Chicago, expected December 2026.',
  },
  photos: {
    label: 'Snapshots',
    title: 'A few moments along the way.',
    blurb: 'Photos are on the way; each frame says what goes in it.',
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
    blurb: 'Cards with an arrow open a one-screen case study. More case studies are on the way.',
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
 * The four version 1 projects (decision 8), each linking to its Case Study
 * (ticket 05). Images are set only where a public-safe one exists (assets
 * inventory, 2026-11-30): the Prefetching architecture diagram from the pitch
 * deck (slide 5) and one panel of the river repo's spatial map. The HERE and
 * Lipton cards show the 'project image' stand-in; HERE maps stay off the site
 * until HERE gives its OK (ADR 0004), though a team photo of the win may go on
 * its card (decision 19). The Job-hunt system appears only in the AI View
 * (ADR 0003), not here.
 */
export const projects: ProjectCard[] = [
  {
    id: 'prefetching',
    title: 'Multi-Agent Pipeline Prefetching',
    oneLine:
      'Co-built a multi-agent pipeline in which agents share one cached document prefix instead of re-reading it.',
    metric: '2.9x',
    tags: ['Multi-agent', 'Local LLM inference'],
    image: {
      src: '/projects/prefetching-architecture.png',
      alt: 'Architecture diagram: an orchestrator warms up the local Llama model and keeps shared document prefixes hot in a prefix cache, while a bridge fingerprints each prompt.',
    },
    href: '/work/pipeline-prefetching/',
  },
  {
    id: 'here',
    title: 'HERE Technologies',
    oneLine:
      'An agentic AI workflow that turns city ordinance PDFs into structured school-zone rules.',
    metric: '1st of 13',
    tags: ['Agentic AI', 'Hackathon'],
    href: '/work/here/',
  },
  {
    id: 'lipton',
    title: 'Lipton / Unilever',
    oneLine:
      'A/B pricing experiments informed 15% revenue growth across the Lipton portfolio.',
    metric: '15%',
    tags: ['A/B testing', 'Brand management'],
    href: '/work/lipton/',
  },
  {
    id: 'river',
    title: 'River Water Quality',
    oneLine:
      'Predicted three water quality measures for South African rivers with XGBoost on 80+ engineered satellite and climate features.',
    metric: 'R² 0.56–0.75',
    tags: ['XGBoost', 'Satellite data'],
    image: {
      src: '/projects/river-spatial-map.png',
      alt: 'Scatter map of the river monitoring stations across South Africa by longitude and latitude, each dot coloured by its measured total alkalinity.',
    },
    href: '/work/river-water-quality/',
  },
  {
    id: 'family-store',
    title: 'Product photos for a small online shop',
    oneLine:
      'Gave 11,236 product photos for a small online shop in Pakistan clean backgrounds and the shop’s logo in about two days, with OpenAI Codex agents and local segmentation models.',
    metric: '11,236',
    tags: ['AI agents', 'Image segmentation', 'Small business'],
    image: {
      src: '/projects/family-store-card.jpg',
      alt: 'Before and after: an oil bottle and its box photographed on a brown sofa, then the same product cut out onto a white background with the shop’s logo in the corner.',
    },
    href: '/work/family-store/',
  },
  {
    id: 'oasis',
    title: 'Oasis',
    oneLine:
      'Hackathon prototype: an XGBoost model on Chicago open data scores the closure risk of immigrant-owned businesses, and a voice consultant explains it in the owner’s language and matches grants.',
    metric: 'AUC 0.92',
    tags: ['XGBoost', 'Voice AI', 'Hackathon prototype'],
    href: '/work/oasis/',
  },
  /*
   * DRAFT STAND-INS (ticket 10). The OpenWorks View lists these two after the
   * Case Studies (ADR 0005), but no card text for them exists yet in this
   * file. Their wording must come from the masters or the jukebox, approved by
   * Ali, before they can ship.
   */
  {
    id: 'hri-lab',
    title: 'HRI Lab data extraction',
    oneLine: 'Draft: the line for this card is still to be written from the masters.',
    metric: 'Draft',
    tags: ['Data extraction'],
    placeholder: true,
  },
  {
    id: 'workshops',
    title: 'Workshop experience',
    oneLine: 'Draft: the line for this card is still to be written from the masters.',
    metric: 'Draft',
    tags: ['Workshops'],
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
  cardOrder: ['prefetching', 'here', 'lipton', 'river', 'family-store', 'oasis'],
  otherWork: ['hri-lab', 'workshops'],
};

/**
 * The OpenWorks View (ADR 0005), the link in the OpenAI OpenWorks partner
 * application. It leads with AI help for small-business owners. DRAFT.
 */
const openworksView: View = {
  heroLines: ['Putting AI', 'to Work'],
  headline:
    'I help small-business owners put AI to work, from a shop’s product photos to an early warning for businesses at risk of closing.',
  about: [
    'I’m completing an MS in Applied Data Science at the University of Chicago (expected December 2026) and work as a Data Science / AI Engineering Intern at HERE Technologies. The work I care most about puts AI in the hands of small-business owners. For a small online shop in Pakistan, I used OpenAI Codex agents and local segmentation models to give 11,236 product photos clean backgrounds and the shop’s logo in about two days, a job estimated at nine weeks by hand; the photos are now live on the store. At WildHacks in April 2026, my team built Oasis, a prototype that predicts the closure risk of immigrant-owned businesses from Chicago open data and has a voice consultant explain the risk to the owner in their own language and match them to grants. Before data science, I spent three years as an Assistant Brand Manager at Lipton Teas & Infusions (Unilever Tea).',
  ],
  cardOrder: ['family-store', 'oasis', 'hri-lab', 'workshops'],
  otherWork: ['prefetching', 'here', 'lipton', 'river'],
};

export const views: { default: View } & Partial<Record<Exclude<ViewKey, 'default'>, View>> = {
  default: defaultView,
  openworks: openworksView,
};

/** The `?for=` keys that have a View built, in a stable order. */
export const viewKeys = Object.keys(views).filter((k) => k !== 'default') as Exclude<
  ViewKey,
  'default'
>[];

/**
 * The View key for a raw `?for=` value. Only a built View's exact key counts
 * (case-sensitive, own keys only); anything else is the Default View.
 */
export function resolveViewKey(raw?: string | null): ViewKey {
  return raw && (viewKeys as string[]).includes(raw) ? (raw as ViewKey) : 'default';
}

/** The View for a `?for=` value; anything unknown gets the Default View. */
export function getView(key?: string | null): View {
  const resolved = resolveViewKey(key);
  return resolved === 'default' ? views.default : (views[resolved] ?? views.default);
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

/*
 * Case Studies (decision 7). DRAFT (decision 15): Ali edits and Approves each
 * page. Facts come only from the project folders named in ticket 10:
 * family store from the Codex run's own output reports (final summary,
 * processing report, unresolved-files list and the first-attempt status);
 * Oasis from Wildhacks_Oasis (walkthrough.md, Oasis/README.md and its backend code).
 * The shop is 'a small online shop in Pakistan', never Ali's own business.
 */
export const caseStudies: CaseStudy[] = [
  {
    slug: 'family-store',
    cardId: 'family-store',
    title: 'Product photos for a small online shop',
    kicker: 'AI agents · Oct 2026',
    summary:
      'Clean backgrounds and the shop’s logo on 11,236 product photos for a small online shop in Pakistan, in about two days instead of an estimated nine weeks by hand.',
    problem:
      'A small online shop in Pakistan had 11,245 product photos taken on sofas, tables and shop floors, and wanted each one on a clean background with the shop’s logo. By hand, at about 2 minutes a photo, that is an estimated 9 weeks of work.',
    did: [
      'Tried generative image editing first and rejected it: in both test edits it changed what the product or its packaging looked like.',
      'Switched to local segmentation models (U2Net and BiRefNet) that cut each product out without redrawing it, then placed it on white with the shop’s own logo.',
      'Ran the whole job with OpenAI Codex agents in 225 batches, with a review pass over every photo and repairs for weak cutouts.',
      'Checked every finished JPEG: it opens cleanly and carries the exact supplied logo.',
      'Flagged 9 photos as failures rather than faking them: products hidden behind plates and flowers, edges lost in black, and one photo that was entirely black.',
    ],
    results: [
      { value: '11,236', caption: 'photos finished and checked' },
      { value: '9', caption: 'flagged as failures, not faked' },
      {
        value: '~2 days',
        caption: 'Oct 24–25, 2026, against an estimated 9 weeks by hand (2 minutes a photo)',
      },
      { value: 'Live', caption: 'the new photos are on the store' },
    ],
    role: 'Solo project: I chose the approach, set the quality bar and directed the Codex agents that ran it.',
    stack: ['OpenAI Codex', 'U2Net', 'BiRefNet', 'ONNX Runtime', 'Python'],
    links: [],
    figure: {
      kind: 'before-after',
      before: {
        src: '/projects/family-store-before.jpg',
        alt: 'Before: an oil bottle and its box photographed on a brown sofa.',
        width: 900,
        height: 900,
      },
      after: {
        src: '/projects/family-store-after.jpg',
        alt: 'After: the same oil bottle and box, unchanged, cut out onto a white background with the shop’s logo in the corner.',
        width: 900,
        height: 900,
      },
      caption: 'One of the 11,236: the original photo, and the finished one with a white background and the shop’s logo.',
    },
  },
  {
    slug: 'oasis',
    cardId: 'oasis',
    title: 'Oasis',
    kicker: 'WildHacks · Apr 2026',
    badge: 'Hackathon prototype',
    summary:
      'A hackathon prototype that predicts which immigrant-owned businesses in Chicago are at risk of closing, then has a voice consultant explain why in the owner’s language and match them to grants.',
    problem:
      'Immigrant-owned small businesses line Chicago commercial corridors such as Devon Avenue, Chinatown, Little Village and Argyle Street. Oasis asks whether open data can spot the ones at risk of closing, early enough to help, and then talk to the owner in their own language.',
    didHeading: 'What the team built',
    did: [
      'Joined Chicago open data on 951 businesses (licenses, food inspections, crime reports) with Census income and rent figures and Google ratings.',
      'Trained an XGBoost classifier to predict whether a business closes within 12 months, tuned with a randomized search and 5-fold cross-validation; SHAP names each business’s top three risk drivers.',
      'Built a voice consultant: OpenAI Whisper listens to the owner, Gemini turns the model’s output into a plain-language diagnosis and matches grant and loan programs for that corridor, and ElevenLabs speaks the answer in English, Hindi, Tamil, Mandarin or Spanish.',
      'Put it on a map of six corridors: click a business to see its risk score and talk to the consultant.',
    ],
    results: [
      { value: 'AUC 0.92', caption: 'on the team’s evaluation; 0.86 in 5-fold cross-validation' },
      { value: '951', caption: 'Chicago businesses in the training data' },
      { value: '5', caption: 'languages the consultant speaks' },
      { value: '30', caption: 'grant and loan programs matched across 6 corridors' },
    ],
    role: 'Draft: team project at WildHacks; Ali’s own part is still to be confirmed.',
    stack: ['XGBoost', 'SHAP', 'OpenAI Whisper', 'Gemini', 'ElevenLabs', 'FastAPI', 'React', 'Mapbox'],
    links: [],
    figure: {
      kind: 'steps',
      steps: [
        'Chicago open data and Census figures',
        'XGBoost closure risk, 0–100',
        'SHAP: the top 3 risk drivers',
        'Gemini: diagnosis and grant match',
        'A voice reply in the owner’s language',
      ],
      caption: 'How Oasis turns open data into advice for one business.',
    },
  },
  /*
   * The four version 1 Case Studies (ticket 05). DRAFT (decision 15). Facts come
   * only from the jukebox and the stream masters; River Water Quality also from
   * its public repo's README (Ali-Mardan/water-quality-prediction-model), whose
   * per-target scores and target-derived-feature caveat the page matches. No
   * dollar figures (decision 34); the prefetching engine is never named
   * (decision 16); HERE gets a Process Diagram only (ADR 0004).
   */
  {
    slug: 'river-water-quality',
    cardId: 'river',
    title: 'River Water Quality',
    kicker: 'EY AI & Data Challenge',
    summary:
      'Predicting three water quality measures for South African rivers from satellite and climate data, with XGBoost.',
    problem:
      'South Africa samples river water at fixed monitoring stations, and sampling is sparse in time and place. The task was to predict total alkalinity, electrical conductance and dissolved reactive phosphorus at sites and dates without a sample. All three are dissolved in the water, so a satellite cannot see them directly; the model has to learn them from land cover, terrain, soil, rainfall and the spectral signature of the area. The training data has 9,319 samples from 162 stations, taken between 2011 and 2015.',
    did: [
      'Engineered 80+ features for each sample: Landsat spectral indices and TerraClimate climate variables from the Microsoft Planetary Computer, plus rolling 3- and 6-month rainfall, soil, terrain, land cover and seasonal terms.',
      'Validated by station, not by row: the final evaluation holds out 20% of the stations, so the model cannot score well by memorizing places.',
      'Trained a separate XGBoost regressor for each target. Deep trees fit the training stations almost perfectly and did worse on held-out ones, so the final models are shallow (depth 2 to 4) and strongly regularized.',
      'Compared random forest, gradient boosting and ridge baselines, an LSTM and Nixtla’s TimeGPT along the way.',
    ],
    notes: [
      {
        heading: 'What the numbers depend on',
        text: 'The strongest features are built from measured target values: the average at the station and the value at nearby stations. Without those six features, held-out R² falls to 0.18 for alkalinity, 0.06 for conductance and 0.10 for phosphorus. So the 0.56 to 0.75 range holds where nearby or past measurements exist; satellite and climate features alone explain little at a station that has never been sampled.',
      },
    ],
    results: [
      { value: 'R² 0.75', caption: 'electrical conductance, on the held-out stations' },
      { value: 'R² 0.70', caption: 'total alkalinity, on the held-out stations' },
      { value: 'R² 0.56', caption: 'dissolved reactive phosphorus (log scale), on the held-out stations' },
      { value: '33 of 162', caption: 'stations held out for the final evaluation' },
    ],
    role: 'I engineered the 80+ features and trained and tuned the three XGBoost models. The code, data and every plot are in my public repo.',
    stack: ['Python', 'XGBoost', 'scikit-learn', 'pandas', 'Landsat', 'TerraClimate', 'Microsoft Planetary Computer'],
    links: [
      {
        label: 'Code and write-up on GitHub',
        href: 'https://github.com/Ali-Mardan/water-quality-prediction-model',
      },
    ],
    figure: {
      kind: 'images',
      images: [
        {
          image: {
            src: '/projects/river-actual-vs-predicted.png',
            alt: 'Scatter plot of predicted against measured electrical conductance at the held-out stations, with a dashed 1:1 line; most points sit close to the line, and the highest values are under-predicted.',
            width: 1000,
            height: 833,
          },
          caption:
            'Electrical conductance at the held-out stations: predicted against measured, with the 1:1 line. The plots for all three targets are in the repo.',
        },
        {
          image: {
            src: '/projects/river-feature-importance.png',
            alt: 'Bar chart of the top 10 features for electrical conductance by XGBoost gain; the station average, loc_mean_cond, is far ahead, followed by neighbor_conductance, then rainfall and seasonal features.',
            width: 1000,
            height: 1006,
          },
          caption:
            'The top 10 features for conductance. The station average and the nearby stations lead by far, which is why the scores depend on past measurements.',
        },
      ],
    },
  },
  {
    slug: 'pipeline-prefetching',
    cardId: 'prefetching',
    title: 'Multi-Agent Pipeline Prefetching',
    kicker: 'Cheetah.ai · UChicago Uncommon Hacks 2026',
    badge: 'Hackathon team project',
    summary:
      'Cheetah.ai: a multi-agent AI pipeline in which agents share one cached document prefix instead of re-reading it, cutting total time-to-first-token 2.9x (104s to 36s) with local LLM inference.',
    problem:
      'In a multi-agent pipeline, each agent starts by reading the same long document before it can answer. With local LLM inference, every one of those re-reads adds to the wait for the first token, and across the whole pipeline the wait adds up.',
    didHeading: 'What the team built',
    did: [
      'A pipeline in which the agents share one cached document prefix instead of each re-reading the document.',
      'An orchestrator that looks ahead at what the agents will need, warms the local model before they ask, and keeps the documents in use resident in the prefix cache while evicting the rest.',
      'A bridge that splits each prompt into the shared part (system prompt and document) and the task, and fingerprints the shared part so it can be matched in the cache.',
      'A before-and-after measurement of total time-to-first-token across the pipeline: 104s down to 36s.',
    ],
    results: [
      { value: '2.9x', caption: 'faster total time-to-first-token across the pipeline' },
      { value: '104s → 36s', caption: 'total time-to-first-token, before and after prefetching' },
    ],
    role: 'Team project. My part: I co-developed the idea, finished the pitch deck and pair-programmed the code, so the commits are under my teammates’ names. Devpost lists the whole team.',
    stack: ['Python', 'Local LLM inference', 'Prefix caching', 'Multi-agent orchestration'],
    links: [
      { label: 'Cheetah.ai on Devpost', href: 'https://devpost.com/software/cheetah-ai' },
      { label: 'Code: samadmd786/cheetah.ai', href: 'https://github.com/samadmd786/cheetah.ai' },
    ],
    figure: {
      kind: 'image',
      image: {
        src: '/projects/prefetching-architecture.png',
        alt: 'Architecture diagram: an orchestrator (observe, look ahead, act, adapt) proactively warms up the local LLM and keeps shared document prefixes hot in a prefix cache, while a bridge fingerprints the system-and-document part of each prompt.',
        width: 1280,
        height: 800,
      },
      caption:
        'The architecture from the team’s pitch deck: the orchestrator warms the local LLM ahead of time and the prefix cache keeps shared documents hot.',
    },
  },
  {
    slug: 'lipton',
    cardId: 'lipton',
    title: 'Lipton / Unilever',
    kicker: 'Unilever Tea, Karachi · 2022 – 2025',
    summary:
      'Three years as an Assistant Brand Manager at Lipton Teas & Infusions (Unilever Tea): a relaunch, a repositioning and a national launch, steered by pricing experiments and measured with causal models.',
    problem:
      'Each brand I managed had a different job: relaunch Lipton Green Tea as a healthy daily habit, take Brooke Bond Supreme from a rural-focused brand to a national player, and grow Lipton’s penetration across the portfolio.',
    did: [
      'Lipton Green Tea: led the relaunch across product, price, packaging and promotion, and partnered with R&D on a non-bitter base that won blind taste tests, launching 6 new flavors to drive trial.',
      'Brooke Bond Supreme: repositioned it as a national brand with integrated campaigns across TV, digital, billboards, in-store and PR, including ‘Bara dana baree zaiqaydar’, and found the high-potential rural store clusters with a K-Means model on distributor sales.',
      'Lipton: ran A/B pricing experiments across the portfolio, built business cases for the pack-price architecture to favor high-sale, high-margin SKUs, and executed the 360-degree ‘The New Rich and Strong Lipton’ campaign on the insight of strength without bitterness.',
      'Jar of Joy: led a cross-functional team of 8 to launch it nationally for Ramzan 2024, and worked on its Effie entry; it was an Effie Pakistan 2025 finalist.',
      'Measured what campaigns added with a Difference-in-Differences model that controls for seasonality and competitor actions, and built Power BI dashboards on household panel, retail audit and sales data that cut manual reporting time by over 30%.',
    ],
    notes: [
      {
        heading: 'Then: The Coca-Cola Company, summer 2026',
        text: 'As a Brand Management intern on Topo Chico and Gold Peak, I ran category audits of RTD tea in the West and premium sparkling water in New York, combining Nielsen retail audit, consumer panel and brand health data, and turned them into a full-funnel marketing playbook presented to brand leadership.',
        links: [
          {
            label: 'Topo Chico',
            href: 'https://www.coca-colacompany.com/brands/waters-and-hydration/topo-chico',
          },
          { label: 'Gold Peak', href: 'https://www.coca-colacompany.com/brands/coffee-tea/gold-peak' },
        ],
      },
    ],
    results: [
      { value: '15%', caption: 'revenue growth across the Lipton portfolio, informed by A/B pricing experiments' },
      { value: '2x', caption: 'Jar of Joy sales against forecast' },
      { value: '2x', caption: 'value and volume growth year on year from the Lipton Green Tea relaunch' },
      { value: '+30%', caption: 'Brooke Bond Supreme revenue year on year after the repositioning' },
      { value: '11.4M', caption: 'YouTube views of the Jar of Joy Ramzan ad (about, Nov 2026)' },
      { value: '7.0M', caption: 'YouTube views of the Supreme Danedar ad (about, Nov 2026)' },
    ],
    role: 'Assistant Brand Manager, Lipton Teas & Infusions (Unilever Tea), Aug 2022 – Aug 2025: Lipton Green Tea, then Brooke Bond Supreme, then Lipton.',
    stack: ['A/B testing', 'Difference-in-Differences', 'K-Means', 'Power BI', 'Python', 'SQL', 'Retail audit', 'Consumer panel'],
    links: [
      { label: 'Jar of Joy ad', href: 'https://www.youtube.com/watch?v=3K-0xWPYlHM' },
      { label: 'Effie Pakistan 2025 finalists', href: 'https://effiepakistan.org/effie-2025-finalists/' },
      { label: 'The New Rich and Strong Lipton', href: 'https://www.youtube.com/watch?v=cMmN8tH9CXI' },
      { label: 'Supreme Danedar ad', href: 'https://www.youtube.com/watch?v=9xa7txqlmeI' },
      { label: 'Lipton Pakistan range', href: 'https://www.liptonteas.com/pk/' },
    ],
    figure: {
      kind: 'steps',
      steps: [
        'Retail audit, consumer panel and sales data',
        'Power BI dashboards and store clustering',
        'A/B pricing tests and pack-price business cases',
        'Campaigns and launches across TV, digital and retail',
        'Difference-in-Differences: what a campaign added',
      ],
      caption: 'How the brand work moved from data to decision. The analyses themselves stay internal.',
    },
  },
  {
    slug: 'here',
    cardId: 'here',
    title: 'HERE Technologies',
    kicker: 'Data Science / AI Engineering Intern · Mar 2026 – now',
    badge: 'Hackathon winner',
    summary:
      'Won HERE’s Chicago hackathon, first of 13 teams, with an agentic AI workflow that turns city ordinance PDFs into structured school-zone rules, then joined the Spatial Data Analytics and Engineering team to map school zones automatically.',
    problem:
      'School-zone rules (where a zone starts and ends, its speed limit and its enforcement hours) sit in city ordinances and fragmented municipal data. Getting them right on the map has relied on manual review.',
    did: [
      'Hackathon: built an agentic AI workflow in which a local LLM (Qwen2.5-7B on Ollama) reads city ordinance PDFs, searches HERE’s location data and outputs structured school-zone rules: boundaries, speed limits and enforcement hours. It won, first of 13 teams, and led to my role on the team.',
      'Built a classification model in Python and SQL that checks which map locations are real schools, by name and distance, cutting false positives by 80%.',
      'Built an automated pipeline that maps school-zone boundaries from school locations, the road network and sign data, validates them against traffic data and sends only low-confidence cases to human review.',
      'Developed a time-series change-point model (PELT) that scores each school zone’s reliability from 15.3M rows of traffic data, queried in SQL on Starburst.',
      'GeoAI Global Hackathon: corrected 1,790 misplaced crowdsourced traffic-sign detections from 12 data sources across 5 countries, snapping GPS traces to the road network and matching each to a verified sign with logistic regression. Top 2 of 7 global teams, presented to the C-suite in Germany.',
    ],
    results: [
      { value: '1st of 13', caption: 'teams at HERE’s Chicago hackathon' },
      { value: '~60%', caption: 'less manual review effort (estimated) from the school-zone pipeline' },
      { value: '80%', caption: 'fewer false-positive school locations' },
      { value: '97%', caption: 'less traffic-sign position error; top 2 of 7 global teams' },
    ],
    role: 'Data Science / AI Engineering Intern on the Spatial Data Analytics and Engineering team, Mar 2026 – present. Both hackathon entries were team projects.',
    stack: ['Python', 'SQL', 'Starburst', 'Ollama', 'Qwen2.5-7B', 'scikit-learn', 'PELT change-point detection', 'Logistic regression'],
    links: [],
    figure: {
      kind: 'steps',
      steps: [
        'City ordinance PDFs',
        'A local LLM agent reads them and searches location data',
        'Structured rules: boundaries, limits, hours',
        'Zones mapped from school locations, roads and signs',
        'Traffic-data check; unsure zones go to review',
      ],
      caption:
        'From a city ordinance to a reviewed school zone. Steps 1–3 are the hackathon workflow; 4–5 are the pipeline that followed.',
    },
  },
];

/** The Case Study at `/work/<slug>/`, or undefined. */
export function caseStudyFor(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
