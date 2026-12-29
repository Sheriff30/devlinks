/** In the order the menu shows them. The database knows the same ones. */
export const PLATFORMS = [
  'github',
  'youtube',
  'linkedin',
  'facebook',
  'frontend-mentor',
  'hashnode',
  'twitter',
  'twitch',
  'devto',
  'codewars',
  'freecodecamp',
  'gitlab',
  'stack-overflow',
] as const;

/** Names are the same in every language. A link must lead to one of `hosts`, or to a site under it. */
export const PLATFORM_INFO = {
  github: { name: 'GitHub', hosts: ['github.com'], example: 'https://www.github.com/johnappleseed' },
  youtube: { name: 'YouTube', hosts: ['youtube.com', 'youtu.be'], example: 'https://www.youtube.com/@johnappleseed' },
  linkedin: { name: 'LinkedIn', hosts: ['linkedin.com'], example: 'https://www.linkedin.com/in/johnappleseed' },
  facebook: { name: 'Facebook', hosts: ['facebook.com'], example: 'https://www.facebook.com/johnappleseed' },
  'frontend-mentor': {
    name: 'Frontend Mentor',
    hosts: ['frontendmentor.io'],
    example: 'https://www.frontendmentor.io/profile/johnappleseed',
  },
  hashnode: { name: 'Hashnode', hosts: ['hashnode.com', 'hashnode.dev'], example: 'https://hashnode.com/@johnappleseed' },
  twitter: { name: 'Twitter', hosts: ['twitter.com', 'x.com'], example: 'https://x.com/johnappleseed' },
  twitch: { name: 'Twitch', hosts: ['twitch.tv'], example: 'https://www.twitch.tv/johnappleseed' },
  devto: { name: 'Dev.to', hosts: ['dev.to'], example: 'https://dev.to/johnappleseed' },
  codewars: { name: 'Codewars', hosts: ['codewars.com'], example: 'https://www.codewars.com/users/johnappleseed' },
  freecodecamp: { name: 'freeCodeCamp', hosts: ['freecodecamp.org'], example: 'https://www.freecodecamp.org/johnappleseed' },
  gitlab: { name: 'GitLab', hosts: ['gitlab.com'], example: 'https://gitlab.com/johnappleseed' },
  'stack-overflow': { name: 'Stack Overflow', hosts: ['stackoverflow.com'], example: 'https://stackoverflow.com/users/1/johnappleseed' },
} as const satisfies Record<(typeof PLATFORMS)[number], { name: string; hosts: readonly string[]; example: string }>;

/** What the database accepts, too. */
export const LONGEST = { name: 40, email: 254, url: 300 } as const;
export const MOST_LINKS = 20;
/** Pixels on a side: the biggest picture taken, and the size it is kept at. */
export const PHOTO = { largest: 1024, kept: 386 } as const;

export const DEMO_STORAGE_KEY = 'devlinks-demo';
