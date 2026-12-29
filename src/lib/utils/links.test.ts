import { describe, expect, it } from 'vite-plus/test';

import { PLATFORM_INFO, PLATFORMS, SAMPLE_PAGE } from '@constants';

import { applyChange, checkUrl, nameOf, tidyLinks } from './links';

describe('checkUrl', () => {
  it('takes every platform’s own example, with or without https', () => {
    for (const platform of PLATFORMS) {
      const { example } = PLATFORM_INFO[platform];
      expect(checkUrl(platform, example)).toBeNull();
      expect(checkUrl(platform, example.replace('https://', ''))).toBeNull();
    }
  });

  it('refuses another site, however it is dressed up', () => {
    expect(checkUrl('github', 'https://gitlab.com/ben')).toBe('wrong');
    expect(checkUrl('github', 'https://github.com.evil.example/ben')).toBe('wrong');
    expect(checkUrl('github', 'https://notgithub.com/ben')).toBe('wrong');
    expect(checkUrl('github', 'https://github.com@evil.example/ben')).toBe('wrong');
    expect(checkUrl('github', 'javascript:alert(1)')).toBe('wrong');
    expect(checkUrl('github', 'http://github.com/ben')).toBe('wrong');
  });

  it('wants somewhere on the platform, unless the site itself is the person’s', () => {
    expect(checkUrl('github', 'https://github.com')).toBe('wrong');
    expect(checkUrl('hashnode', 'ben.hashnode.dev')).toBeNull();
    expect(checkUrl('github', '  ')).toBe('empty');
  });
});

describe('tidyLinks', () => {
  it('stores a full address', () => {
    const [link] = tidyLinks([{ id: '1', platform: 'hashnode', url: ' ben.hashnode.dev ' }]);
    expect(link?.url).toBe('https://ben.hashnode.dev/');
  });
});

describe('applyChange', () => {
  it('changes only its own part', () => {
    expect(applyChange(SAMPLE_PAGE, { links: [] })).toEqual({ ...SAMPLE_PAGE, links: [] });
    const details = { firstName: 'Omar', lastName: 'Farid', email: '', photo: null };
    const changed = applyChange(SAMPLE_PAGE, { details });
    expect(changed.links).toBe(SAMPLE_PAGE.links);
    expect(nameOf(changed)).toBe('Omar Farid');
  });
});
