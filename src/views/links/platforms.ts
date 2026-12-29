import type { ComponentType, SVGProps } from 'react';

import type { Platform } from '@app-types';

import {
  CodewarsIcon,
  DevToIcon,
  FacebookIcon,
  FreeCodeCampIcon,
  FrontendMentorIcon,
  GitHubIcon,
  GitLabIcon,
  HashnodeIcon,
  LinkedInIcon,
  StackOverflowIcon,
  TwitchIcon,
  TwitterIcon,
  YouTubeIcon,
} from '@assets/icons';

type Look = { Icon: ComponentType<SVGProps<SVGSVGElement>>; className: string };

/** Each platform's sign, and its link's colours. */
export const LOOKS = {
  github: { Icon: GitHubIcon, className: 'bg-site-github text-white' },
  youtube: { Icon: YouTubeIcon, className: 'bg-site-youtube text-white' },
  linkedin: { Icon: LinkedInIcon, className: 'bg-site-linkedin text-white' },
  facebook: { Icon: FacebookIcon, className: 'bg-site-facebook text-white' },
  'frontend-mentor': { Icon: FrontendMentorIcon, className: 'bg-site-frontend-mentor text-fg inset-ring inset-ring-border' },
  hashnode: { Icon: HashnodeIcon, className: 'bg-site-hashnode text-white' },
  twitter: { Icon: TwitterIcon, className: 'bg-site-twitter text-white' },
  twitch: { Icon: TwitchIcon, className: 'bg-site-twitch text-white' },
  devto: { Icon: DevToIcon, className: 'bg-site-devto text-white' },
  codewars: { Icon: CodewarsIcon, className: 'bg-site-codewars text-white' },
  freecodecamp: { Icon: FreeCodeCampIcon, className: 'bg-site-freecodecamp text-white' },
  gitlab: { Icon: GitLabIcon, className: 'bg-site-gitlab text-white' },
  'stack-overflow': { Icon: StackOverflowIcon, className: 'bg-site-stack-overflow text-white' },
} as const satisfies Record<Platform, Look>;
