import freyaFilm from '@/assets/character-intros/freya-introduction.mp4.asset.json';
import erinFilm from '@/assets/character-intros/erin-sofa-introduction.mp4.asset.json';
import freyaPoster from '@/assets/character-intros/freya-poster.jpg.asset.json';
import erinPoster from '@/assets/character-intros/erin-sofa-poster.jpg.asset.json';

export interface CharacterIntro {
  characterId: string;
  name: string;
  handle: string;
  url: string;
  poster: string;
  summary: string;
}

/** Reusable library media, never scheduled into the canonical public demos. */
export const CHARACTER_INTROS: CharacterIntro[] = [
  { characterId: 'gg05', name: 'Freya Collins', handle: '@freya_for_future_GG05', url: freyaFilm.url, poster: freyaPoster.url,
    summary: 'Freya challenges climate promises and asks companies to publish evidence rather than polished assurances.' },
  { characterId: 'gg12', name: 'Erin Walsh', handle: '@erinactually_GG12', url: erinFilm.url, poster: erinPoster.url,
    summary: 'Erin asks people to check the whole story rather than judge someone from an edited clip.' },
];