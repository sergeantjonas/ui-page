import type { Answers, Shot, StoryShot } from './pictures.ts';

// What the pictures in portfolio/ show. The page asks no API, and its example is a tea shop that
// does not exist, so there is nothing to make up here but the time.

/** The time in the pictures. */
export const NOW = '2026-12-28T19:30:00+01:00';

/** The page asks nothing. A request that comes later stops the pictures. */
export const answers: Answers = {};

/** The page in one of its looks. */
const look = (name: 'ebb' | 'nightjar' | 'newspaper' | 'platform'): Shot => ({
  path: `/?look=${name}`,
  ready: async (page) => {
    await page.getByRole('heading', { name: 'Open orders' }).waitFor();
    await page.locator(`html[data-look=${name}]`).waitFor();
  },
});

/** For the room in Prism, and for when someone shares the link. */
export const room: { laptop: Shot; phone: Shot } = {
  laptop: { ...look('ebb'), colours: 'dark' },
  phone: { ...look('nightjar'), colours: 'dark' },
};
export const share: Shot = room.laptop;

/** For the story, by the name that story.md uses: `newspaper` is `newspaper-1440.webp`. */
export const story: Record<string, StoryShot> = {
  newspaper: look('newspaper'),
  platform: { ...look('platform'), colours: 'dark' },
};
