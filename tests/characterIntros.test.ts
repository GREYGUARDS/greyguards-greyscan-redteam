import { expect, test } from 'bun:test';
import { CHARACTER_INTROS } from '../src/lib/characterIntros';
import profiles from '../src/lib/characterProfiles.json';
import { filterCatalogue, type CatalogueEntry } from '../src/lib/injectCatalogue';

test('introductions retain each character’s stable library identity', () => {
  expect([...new Set(CHARACTER_INTROS.map(c => c.characterId))]).toEqual(['gg05', 'gg12', 'gg07', 'gg19', 'gg13', 'gg16', 'gg01']);
  for (const intro of CHARACTER_INTROS) {
    const profile = profiles.find(p => p.code.toLowerCase() === intro.characterId);
    expect(profile?.name).toBe(intro.name);
    expect(profile?.handle).toBe(intro.handle);
    expect(intro.url).toMatch(/\.mp4$/);
  }
});

test('Erin’s student-flat test is separate and preserves her existing sofa introduction', () => {
  const erin = CHARACTER_INTROS.filter(c => c.characterId === 'gg12');
  expect(erin).toHaveLength(3);
  expect(erin.find(c => !c.variant)?.url).toContain('erin-sofa-introduction.mp4');
  expect(erin.find(c => c.variant === 'student-flat')?.url).toContain('erin-student-introduction.mp4');
  expect(new Set(CHARACTER_INTROS.map(c => `${c.characterId}:${c.variant ?? 'intro'}`)).size).toBe(CHARACTER_INTROS.length);
});

test('library introductions can be filtered independently of demo and saved media', () => {
  const entries: CatalogueEntry[] = ['demo', 'saved', 'library'].map((origin, i) => ({
    id: String(i), brand: 'Freya Collins', session: 'Cast', origin: origin as CatalogueEntry['origin'],
    content: 'Evidence', source: 'Freya', offset: 0, channel: 'TikTok', phase: 'Introduction', status: 'Ready',
  }));
  expect(filterCatalogue(entries, { search: '', brand: 'all', channel: 'all', phase: 'all', origin: 'library' }).map(e => e.id)).toEqual(['2']);
});
test('the Truth Seeker’s showcase is keyed to his stable code and is a variant, so his lead still stays', () => {
  const profile = profiles.find(p => p.code === 'GG01');
  const films = CHARACTER_INTROS.filter(c => c.characterId === profile?.code.toLowerCase());
  expect(films.map(c => c.variant)).toEqual(['showcase', 'showcase-linkedin']);
  expect(films[0].url).toContain('truth-seeker-showcase.mp4');
  expect(films[1].url).toContain('truth-seeker-linkedin-showcase.mp4');
  expect(films.some(c => !c.variant)).toBe(false);
});
