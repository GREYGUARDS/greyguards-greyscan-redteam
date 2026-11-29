import { expect, test } from 'bun:test';
import { CHARACTER_INTROS } from '../src/lib/characterIntros';
import profiles from '../src/lib/characterProfiles.json';
import { filterCatalogue, type CatalogueEntry } from '../src/lib/injectCatalogue';

test('introductions retain Freya and Erin’s stable library identities', () => {
  expect(CHARACTER_INTROS.map(c => c.characterId)).toEqual(['gg05', 'gg12']);
  for (const intro of CHARACTER_INTROS) {
    const profile = profiles.find(p => p.code.toLowerCase() === intro.characterId);
    expect(profile?.name).toBe(intro.name);
    expect(profile?.handle).toBe(intro.handle);
    expect(intro.url).toMatch(/\.mp4$/);
  }
});

test('library introductions can be filtered independently of demo and saved media', () => {
  const entries: CatalogueEntry[] = ['demo', 'saved', 'library'].map((origin, i) => ({
    id: String(i), brand: 'Freya Collins', session: 'Cast', origin: origin as CatalogueEntry['origin'],
    content: 'Evidence', source: 'Freya', offset: 0, channel: 'TikTok', phase: 'Introduction', status: 'Ready',
  }));
  expect(filterCatalogue(entries, { search: '', brand: 'all', channel: 'all', phase: 'all', origin: 'library' }).map(e => e.id)).toEqual(['2']);
});