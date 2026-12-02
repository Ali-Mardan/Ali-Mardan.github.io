/*
 * Ticket 06: the four Stream Views (ADR 0001) and the Job-hunt system, shown
 * only in the AI View (ADR 0003).
 */
import { describe, expect, it } from 'vitest';
import * as site from '../src/data/site';
import {
  caseStudies,
  caseStudyFor,
  cardsFor,
  getView,
  projects,
  resolveViewKey,
  viewKeys,
  views,
  type ViewKey,
} from '../src/data/site';

const STREAM_KEYS = ['marketing', 'pm', 'ds', 'ai'] as const;
const ALL_KEYS = [...STREAM_KEYS, 'openworks'] as const;
const JOB_HUNT = 'job-hunt-system';

/** The ids a View shows, main row and Other Work together. */
function shownIn(key: ViewKey): string[] {
  const { main, other } = cardsFor(getView(key));
  return [...main, ...other].map((c) => c.id);
}

describe('?for= keys', () => {
  for (const key of ALL_KEYS) {
    it(`${key} resolves to its own View`, () => {
      expect(resolveViewKey(key)).toBe(key);
      expect(viewKeys).toContain(key);
      expect(getView(key)).not.toBe(views.default);
    });
  }

  it('unknown, empty, inherited and wrong-case keys give the Default View', () => {
    for (const raw of [null, undefined, '', 'nope', 'AI', 'Marketing', 'toString', '__proto__', 'constructor', 'data-scientist']) {
      expect(resolveViewKey(raw), String(raw)).toBe('default');
      expect(getView(raw), String(raw)).toBe(views.default);
    }
  });

  it('each Stream View has its own headline and about paragraph', () => {
    const seen = new Set<string>([views.default.headline]);
    for (const key of STREAM_KEYS) {
      const view = getView(key);
      expect(seen.has(view.headline), key).toBe(false);
      seen.add(view.headline);
      expect(view.about.join(' '), key).not.toBe(views.default.about.join(' '));
    }
  });
});

describe('nothing is hidden (ADR 0001)', () => {
  const everyCardButJobHunt = projects
    .map((p) => p.id)
    .filter((id) => id !== JOB_HUNT)
    .sort();

  for (const key of ['default', ...ALL_KEYS] as ViewKey[]) {
    it(`the ${key} View lists every card exactly once across main and Other Work`, () => {
      const shown = shownIn(key);
      expect(new Set(shown).size, 'no card twice').toBe(shown.length);
      const expected = key === 'ai' ? [...everyCardButJobHunt, JOB_HUNT].sort() : everyCardButJobHunt;
      expect([...shown].sort()).toEqual(expected);
    });
  }

  it('each View changes only the headline, the about paragraph and the card order', () => {
    for (const key of ALL_KEYS) {
      expect(Object.keys(getView(key)).sort(), key).toEqual(
        ['about', 'cardOrder', 'headline', 'heroLines', 'otherWork'].sort(),
      );
    }
  });

  it('the four Stream Views each lead with a different card', () => {
    const firsts = STREAM_KEYS.map((k) => getView(k).cardOrder[0]);
    expect(new Set(firsts).size).toBe(STREAM_KEYS.length);
  });
});

describe('the Job-hunt system (ADR 0003)', () => {
  it('has a Project Card and a Case Study at /work/job-hunt-system/', () => {
    const card = projects.find((p) => p.id === JOB_HUNT);
    expect(card?.href).toBe('/work/job-hunt-system/');
    expect(card?.placeholder).toBeFalsy();
    expect(caseStudyFor(JOB_HUNT)?.cardId).toBe(JOB_HUNT);
  });

  it('is in the AI View only, in its main row', () => {
    expect(getView('ai').cardOrder).toContain(JOB_HUNT);
    for (const key of ['default', 'marketing', 'pm', 'ds', 'openworks'] as ViewKey[]) {
      expect(shownIn(key), key).not.toContain(JOB_HUNT);
    }
  });

  it('is linked from nowhere but its own card', () => {
    const elsewhere = {
      views: Object.fromEntries(
        Object.entries(views).map(([k, v]) => [k, { ...v, cardOrder: [], otherWork: [] }]),
      ),
      cards: projects.filter((p) => p.id !== JOB_HUNT),
      studies: caseStudies.filter((c) => c.slug !== JOB_HUNT),
      sections: site.sections,
      stats: site.stats,
      experience: site.experience,
      notes: site.notes,
      contactLinks: site.contactLinks,
    };
    expect(JSON.stringify(elsewhere)).not.toContain('/work/job-hunt-system');
  });

  it('is noindexed and has no link to code', () => {
    const study = caseStudyFor(JOB_HUNT)!;
    expect(study.noindex).toBe(true);
    expect(study.links.filter((l) => /github\.com|gitlab|bitbucket/i.test(l.href))).toEqual([]);
    expect(JSON.stringify(study)).not.toMatch(/github\.com/i);
  });

  it('is framed as evaluation and grounded generation with a human in the loop', () => {
    const text = JSON.stringify([caseStudyFor(JOB_HUNT), projects.find((p) => p.id === JOB_HUNT)]);
    expect(text).toMatch(/evaluat/i);
    expect(text).toMatch(/grounded generation/i);
    expect(text).toMatch(/human in the loop/i);
    expect(caseStudyFor(JOB_HUNT)!.figure?.kind).toBe('steps');
  });

  it('is the only Case Study kept out of search', () => {
    expect(caseStudies.filter((c) => c.noindex).map((c) => c.slug)).toEqual([JOB_HUNT]);
  });
});

describe('the HRI Lab and workshop cards (ticket 10 follow-up)', () => {
  for (const id of ['hri-lab', 'workshops']) {
    it(`${id} carries real text, not the stand-in`, () => {
      const card = projects.find((p) => p.id === id)!;
      expect(card.placeholder).toBeFalsy();
      expect(card.metric).not.toBe('Draft');
      expect(card.oneLine).not.toMatch(/^Draft/);
    });
  }
});

describe('page text rules', () => {
  const everything = JSON.stringify({
    views,
    projects,
    caseStudies,
    person: site.person,
    sections: site.sections,
    stats: site.stats,
    experience: site.experience,
    notes: site.notes,
    photoStrip: site.photoStrip,
  });

  it('never names vLLM or MLX (decision 16)', () => {
    expect(everything).not.toMatch(/vllm|mlx/i);
  });

  it('never states a GPA', () => {
    expect(everything).not.toMatch(/\bGPA\b/i);
  });

  it('gives no dollar figures (decision 34)', () => {
    expect(everything).not.toMatch(/\$\s?\d/);
  });

  it('holds no plain email address', () => {
    expect(everything).not.toMatch(/[\w.+-]+@[\w-]+\.\w+/);
    expect(everything).not.toMatch(/mailto:/i);
  });
});
