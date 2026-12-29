import type { Page } from '@app-types';

/** What a visitor starts with. */
export const SAMPLE_PAGE: Page = {
  slug: null,
  firstName: 'Ben',
  lastName: 'Wright',
  email: 'ben@example.com',
  photo: '/art/ben.jpg',
  links: [
    { id: 'github', platform: 'github', url: 'https://www.github.com/benwright' },
    { id: 'youtube', platform: 'youtube', url: 'https://www.youtube.com/benwright' },
    { id: 'linkedin', platform: 'linkedin', url: 'https://www.linkedin.com/in/benwright' },
  ],
  isMine: true,
};
