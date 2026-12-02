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
