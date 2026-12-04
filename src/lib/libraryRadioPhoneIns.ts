import type { Inject } from '@/pages/RedTeam';
import climateDebateAudio from '@/assets/character-intros/talkuk-climate-debate.mp3.asset.json';

/**
 * Reusable TalkUK recordings for the host library.
 * These are deliberately separate from the canonical public demo timelines.
 */
export const LIBRARY_RADIO_PHONE_INS: Inject[] = [
  {
    id: 'library-talkuk-climate-debate',
    timestamp: 0,
    type: 'news_article',
    source: 'TalkUK · The Midday Debate · Reusable recording',
    reach: 0,
    sentiment: 'confused',
    content: 'Erin and Freya debunk false claims about snow, airport thermometers and the Sun, laughing as the Truth Seeker becomes increasingly frustrated.',
    requiresResponse: false,
    responseOptions: [],
    visual: {
      template: 'radio',
      label: 'TalkUK · Climate phone-in',
      data: {
        station: 'TalkUK',
        show: 'The Midday Debate · Global warming',
        presenter: 'Geoff Pennington',
        audioUrl: climateDebateAudio.url,
        callers: [
          { name: 'Erin', location: 'South Wales', text: 'Student and self-described sceptic' },
          { name: 'Freya', location: 'Surrey', text: 'Climate campaigner' },
          { name: 'Truth Seeker', location: 'Lancashire', text: 'Conspiracy commentator' },
        ],
        script: [
          { who: -1, start: 0, text: "This is The Midday Debate on TalkUK. Today, global warming. Three guests are with me. Quick hellos, please." },
          { who: 0, start: 7.4, text: "Hiya, I'm Erin. I'm a student, and I question everything." },
          { who: 1, start: 13.75, text: "Hello, I'm Freya. I campaign on climate." },
          { who: 2, start: 17.26, text: "And I'm the Truth Seeker. I say what the telly won't." },
          { who: -1, start: 21.46, text: 'Truth Seeker, you first.' },
          { who: 2, start: 22.88, text: 'Right. Global warming is a scam. It snowed in Barnsley last week! Explain that!' },
          { who: 1, start: 28.02, text: "That's weather, not climate. One cold Tuesday in Barnsley doesn't cancel a hundred and fifty years of measurements." },
          { who: 2, start: 36.37, text: 'Measurements! The thermometers are rigged. They put them next to airports so they read hot.' },
          { who: 0, start: 40.93, text: "Sorry, rigged thermometers? Who's rigging them, the pilots?" },
          { who: 2, start: 45.58, text: "And the sun's just closer now. Nobody tells you that!" },
          { who: 1, start: 48.6, text: "Closer? The Earth's orbit hasn't moved. Satellites show the sun's output is flat while temperatures keep climbing." },
          { who: 0, start: 58.16, text: "Even I check my sources, and I'm the one in the tinfoil hat!" },
          { who: 2, start: 63.54, text: "Stop laughing! This is exactly what they want! You're all in on it!" },
          { who: -1, start: 67.44, text: "And on that note, we'll take a break." },
        ],
      },
    },
  },
];
