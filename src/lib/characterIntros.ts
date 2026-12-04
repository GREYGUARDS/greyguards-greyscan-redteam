import freyaFilm from '@/assets/character-intros/freya-introduction.mp4.asset.json';
import erinFilm from '@/assets/character-intros/erin-sofa-introduction.mp4.asset.json';
import freyaPoster from '@/assets/character-intros/freya-poster.jpg.asset.json';
import erinPoster from '@/assets/character-intros/erin-sofa-poster.jpg.asset.json';
import erinStudentFilm from '@/assets/character-intros/erin-student-introduction.mp4.asset.json';
import erinMirrorFilm from '@/assets/character-intros/erin-mirror-introduction.mp4.asset.json';
import erinMirrorPoster from '@/assets/character-intros/erin-mirror-poster.jpg.asset.json';
import erinStudentPoster from '@/assets/character-intros/erin-student-poster.jpg.asset.json';
import sophieFilm from '@/assets/character-intros/sophie-introduction.mp4.asset.json';
import sophiePoster from '@/assets/character-intros/sophie-poster.jpg.asset.json';
import rosieFilm from '@/assets/character-intros/rosie-introduction.mp4.asset.json';
import rosiePoster from '@/assets/character-intros/rosie-poster.jpg.asset.json';
import leahFilm from '@/assets/character-intros/leah-introduction.mp4.asset.json';
import leahPoster from '@/assets/character-intros/leah-poster.jpg.asset.json';
import chloeFilm from '@/assets/character-intros/chloe-introduction.mp4.asset.json';
import chloePoster from '@/assets/character-intros/chloe-poster.jpg.asset.json';
import truthSeekerFilm from '@/assets/character-intros/truth-seeker-showcase.mp4.asset.json';
import truthSeekerPoster from '@/assets/character-intros/truth-seeker-showcase-poster.jpg.asset.json';
import truthSeekerLinkedInFilm from '@/assets/character-intros/truth-seeker-linkedin-showcase.mp4.asset.json';
import truthSeekerLinkedInPoster from '@/assets/character-intros/truth-seeker-linkedin-showcase-poster.jpg.asset.json';

export interface CharacterIntro {
  variant?: string;
  title?: string;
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
  { characterId: 'gg12', variant: 'student-flat', title: 'Student-flat introduction', name: 'Erin Walsh', handle: '@erinactually_GG12', url: erinStudentFilm.url, poster: erinStudentPoster.url,
    summary: 'Erin introduces her scepticism about government and news reporting, urging people to stay alert and question what they hear.' },
  { characterId: 'gg12', variant: 'hallway-mirror', title: 'Hallway-mirror introduction', name: 'Erin Walsh', handle: '@erinactually_GG12', url: erinMirrorFilm.url, poster: erinMirrorPoster.url,
    summary: 'Erin argues that stories vanishing from feeds signal something is wrong, urging people to check timestamps and resist being gaslit.' },
  { characterId: 'gg07', name: 'Sophie Bennett', handle: '@rentisbroken_GG07', url: sophieFilm.url, poster: sophiePoster.url,
    summary: 'Sophie mocks high student rents and asks renters to post suspicious landlord notices so they can be checked.' },
  { characterId: 'gg19', name: 'Rosie Hall', handle: '@rosiecreates_GG19', url: rosieFilm.url, poster: rosiePoster.url,
    summary: 'Rosie says she wants proof of real changes, not pledges, when a brand she loves claims to have gone green.' },
  { characterId: 'gg13', name: 'Leah Carter', handle: '@leahfitlife_GG13', url: leahFilm.url, poster: leahPoster.url,
    summary: 'Leah says she is not sponsored and wants brands to show what is really in the products people put in their bodies.' },
  { characterId: 'gg16', name: 'Chloe Evans', handle: '@chloetravels_GG16', url: chloeFilm.url, poster: chloePoster.url,
    summary: 'Chloe promises honest budget-travel reports on delays, refunds and declined cards, and to call out any company that lets her down.' },
  { characterId: 'gg01', variant: 'showcase', title: 'LinkedIn showcase · Clean, no overlays', name: 'The Truth Seeker', handle: '@ExposedUK_GG01', url: truthSeekerFilm.url, poster: truthSeekerPoster.url,
    summary: 'The Truth Seeker furiously claims companies sell things to customers to make money, then adds aliens to the conspiracy.' },
  { characterId: 'gg01', variant: 'showcase-linkedin', title: 'Truth Seeker - LinkedIn showcase', name: 'The Truth Seeker', handle: '@ExposedUK_GG01', url: truthSeekerLinkedInFilm.url, poster: truthSeekerLinkedInPoster.url,
    summary: 'The Truth Seeker tells 1.2 million followers that companies selling things for money is a conspiracy, then blames aliens.' },
];