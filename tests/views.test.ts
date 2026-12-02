import { describe, expect, it } from 'vitest';
import { cardsFor, getView, resolveViewKey, viewKeys, views } from '../src/data/site';

describe('resolveViewKey', () => {
  it('returns openworks for ?for=openworks', () => {
    expect(resolveViewKey('openworks')).toBe('openworks');
  });

  it('falls back to default for a missing, empty or unknown key', () => {
    expect(resolveViewKey(null)).toBe('default');
    expect(resolveViewKey(undefined)).toBe('default');
    expect(resolveViewKey('')).toBe('default');
    expect(resolveViewKey('nope')).toBe('default');
  });

  it('does not accept inherited object keys', () => {
    expect(resolveViewKey('toString')).toBe('default');
    expect(resolveViewKey('__proto__')).toBe('default');
  });

  it('is case-sensitive, so the sent links stay the only spelling', () => {
    expect(resolveViewKey('OpenWorks')).toBe('default');
  });
});

describe('viewKeys', () => {
  it('lists every built View except the Default View', () => {
    expect(viewKeys).toContain('openworks');
    expect(viewKeys).not.toContain('default');
  });
});

describe('getView', () => {
  it('gives the Default View for an unknown key', () => {
    expect(getView('nope')).toBe(views.default);
  });

  it('gives the OpenWorks View for openworks', () => {
    expect(getView('openworks')).not.toBe(views.default);
  });
});

describe('the OpenWorks View', () => {
  const { main, other } = cardsFor(getView('openworks'));

  it('leads with family store, Oasis, the HRI Lab data extraction, then the workshops', () => {
    expect(main.map((c) => c.id)).toEqual(['family-store', 'oasis', 'hri-lab', 'workshops']);
  });

  it('hides nothing: every Project Card is on it once', () => {
    const shown = [...main, ...other].map((c) => c.id).sort();
    const defaultShown = (() => {
      const d = cardsFor(views.default);
      return [...d.main, ...d.other].map((c) => c.id).sort();
    })();
    expect(shown).toEqual(defaultShown);
    expect(new Set(shown).size).toBe(shown.length);
  });

  it('changes only the headline, about and card order', () => {
    const ow = getView('openworks');
    expect(Object.keys(ow).sort()).toEqual(Object.keys(views.default).sort());
  });
});

describe('the Default View', () => {
  it('still leads with the four version 1 projects', () => {
    expect(cardsFor(views.default).main.slice(0, 4).map((c) => c.id)).toEqual([
      'prefetching',
      'here',
      'lipton',
      'river',
    ]);
  });
});
