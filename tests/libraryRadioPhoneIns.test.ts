import { expect, test } from 'bun:test';
import { LIBRARY_RADIO_PHONE_INS } from '../src/lib/libraryRadioPhoneIns';
import climateDebateAudio from '../src/assets/character-intros/talkuk-climate-debate.mp3.asset.json';
import { filterCatalogue, type CatalogueEntry } from '../src/lib/injectCatalogue';

test('the reusable climate phone-in has four distinct roles and a recorded transcript', () => {
  expect(LIBRARY_RADIO_PHONE_INS).toHaveLength(1);
  const phoneIn = LIBRARY_RADIO_PHONE_INS[0];
  const data = phoneIn.visual?.data;
  expect(data?.audioUrl).toBe(climateDebateAudio.url);
  expect(data?.presenter).toBe('Geoff Pennington');
  expect(data?.callers?.map((caller: { name: string }) => caller.name)).toEqual(['Erin', 'Freya', 'Truth Seeker']);
  expect(data?.script).toHaveLength(14);
  expect(data?.script?.filter((line: { who: number }) => line.who === -1)).toHaveLength(3);
  expect(data?.script?.filter((line: { who: number }) => line.who === 0)).toHaveLength(3);
  expect(data?.script?.filter((line: { who: number }) => line.who === 1)).toHaveLength(3);
  expect(data?.script?.filter((line: { who: number }) => line.who === 2)).toHaveLength(5);
  expect(phoneIn.requiresResponse).toBe(false);
});

test('the reusable recording stays in the library rather than a demo timeline', () => {
  const entry: CatalogueEntry = {
    id: 'library:radio:climate-debate', brand: 'TalkUK cast', session: 'Character library', origin: 'library',
    channel: 'Radio phone-in', phase: 'Reusable', status: 'Climate debate', content: LIBRARY_RADIO_PHONE_INS[0].content,
    source: LIBRARY_RADIO_PHONE_INS[0].source, offset: 0, inject: LIBRARY_RADIO_PHONE_INS[0],
  };
  expect(filterCatalogue([entry], { search: '', brand: 'all', channel: 'Radio phone-in', phase: 'all', origin: 'library' })).toEqual([entry]);
  expect(filterCatalogue([entry], { search: '', brand: 'all', channel: 'all', phase: 'all', origin: 'demo' })).toEqual([]);
});
