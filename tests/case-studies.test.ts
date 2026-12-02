import { describe, expect, it } from 'vitest';
import { caseStudies, caseStudyFor, projects } from '../src/data/site';

describe('Case Studies', () => {
  it('has the family-store and Oasis pages', () => {
    expect(caseStudies.map((c) => c.slug)).toEqual(
      expect.arrayContaining(['family-store', 'oasis']),
    );
  });

  it('are each reachable from their Project Card', () => {
    for (const study of caseStudies) {
      const card = projects.find((p) => p.id === study.cardId);
      expect(card?.href).toBe(`/work/${study.slug}/`);
    }
  });

  it('every card link to /work/ has a Case Study behind it', () => {
    for (const card of projects.filter((p) => p.href?.startsWith('/work/'))) {
      const slug = card.href!.replace(/^\/work\//, '').replace(/\/$/, '');
      expect(caseStudyFor(slug)?.cardId).toBe(card.id);
    }
  });

  it('labels Oasis a hackathon prototype', () => {
    expect(caseStudyFor('oasis')?.badge).toBe('Hackathon prototype');
  });
});

/* Ticket 05: the four version 1 Case Studies. */
const FOUR = [
  { slug: 'river-water-quality', cardId: 'river' },
  { slug: 'pipeline-prefetching', cardId: 'prefetching' },
  { slug: 'lipton', cardId: 'lipton' },
  { slug: 'here', cardId: 'here' },
];

/** Every string on a Case Study and its Project Card, as one blob. */
function textOf(slug: string): string {
  const study = caseStudyFor(slug);
  const card = projects.find((p) => p.id === study?.cardId);
  return JSON.stringify([study, card]);
}

describe('the four version 1 Case Studies', () => {
  for (const { slug, cardId } of FOUR) {
    it(`${slug} exists and is linked from the ${cardId} card, which is no longer a stand-in`, () => {
      const study = caseStudyFor(slug);
      expect(study?.cardId).toBe(cardId);
      const card = projects.find((p) => p.id === cardId);
      expect(card?.href).toBe(`/work/${slug}/`);
      expect(card?.placeholder).toBeFalsy();
    });
  }

  it('no Case Study names vLLM or MLX, states a GPA or gives a dollar figure', () => {
    for (const study of caseStudies) {
      const text = textOf(study.slug);
      expect(text, study.slug).not.toMatch(/vllm|mlx/i);
      expect(text, study.slug).not.toMatch(/\bGPA\b/i);
      expect(text, study.slug).not.toMatch(/\$\s?\d/);
    }
  });

  it('HERE shows only a Process Diagram: no image file anywhere on the page', () => {
    const here = caseStudyFor('here');
    expect(here?.figure?.kind).toBe('steps');
    expect(JSON.stringify(here)).not.toMatch(/\.(png|jpe?g|gif|webp|svg|avif)\b/i);
  });

  it('Cheetah.ai gives the 2.9x time-to-first-token, says local LLM inference and links Devpost and the teammate repo', () => {
    const text = textOf('pipeline-prefetching');
    expect(text).toContain('2.9x');
    expect(text).toMatch(/104s/);
    expect(text).toMatch(/36s/);
    expect(text).toContain('time-to-first-token');
    expect(text).toContain('local LLM inference');
    const hrefs = caseStudyFor('pipeline-prefetching')!.links.map((l) => l.href);
    expect(hrefs).toContain('https://devpost.com/software/cheetah-ai');
    expect(hrefs).toContain('https://github.com/samadmd786/cheetah.ai');
  });

  it('River Water Quality uses the repo plots and its per-target scores, not an average R² of 0.75', () => {
    const river = caseStudyFor('river-water-quality')!;
    expect(river.figure?.kind).toBe('images');
    const text = textOf('river-water-quality');
    expect(text).not.toMatch(/average R²/i);
    for (const r2 of ['0.75', '0.70', '0.56']) expect(text).toContain(r2);
    expect(river.links.map((l) => l.href)).toContain(
      'https://github.com/Ali-Mardan/water-quality-prediction-model',
    );
  });

  it('Lipton links the kept Public Outputs and none of the dropped ones', () => {
    const hrefs = caseStudyFor('lipton')!.links.map((l) => l.href);
    for (const kept of [
      'https://www.youtube.com/watch?v=3K-0xWPYlHM',
      'https://effiepakistan.org/effie-2025-finalists/',
      'https://www.youtube.com/watch?v=cMmN8tH9CXI',
      'https://www.youtube.com/watch?v=9xa7txqlmeI',
    ]) {
      expect(hrefs).toContain(kept);
    }
    expect(JSON.stringify(caseStudyFor('lipton'))).not.toMatch(/instagram|daraz/i);
  });
});
