import { describe, expect, it } from 'vitest';
import {
  formatRepoUpdatedDate,
  getRepoShortDescription,
  mapGitHubLanguageToIcon,
  normalizeGitHubProfile,
  normalizeGitHubRepos,
  normalizeWebsiteUrl,
} from './github';

describe('github pure domain helpers', () => {
  it('maps GitHub language names to local icon keys', () => {
    expect(mapGitHubLanguageToIcon('Python')).toBe('python');
    expect(mapGitHubLanguageToIcon('typescript')).toBe('typescript');
    expect(mapGitHubLanguageToIcon('JavaScript')).toBe('javascript');
    expect(mapGitHubLanguageToIcon('Rust')).toBe('rust');
    expect(mapGitHubLanguageToIcon('Go')).toBe('go');
    expect(mapGitHubLanguageToIcon('HTML')).toBe('html5');
    expect(mapGitHubLanguageToIcon('SCSS')).toBe('css3');
    expect(mapGitHubLanguageToIcon('PLpgSQL')).toBe('sql');
    expect(mapGitHubLanguageToIcon('Dockerfile')).toBe('docker');
    expect(mapGitHubLanguageToIcon(null)).toBe('github');
    expect(mapGitHubLanguageToIcon('COBOL')).toBe('github');
  });

  it('normalizes live website URLs safely', () => {
    expect(normalizeWebsiteUrl('https://simonkolaaa.github.io/CarFix/')).toBe(
      'https://simonkolaaa.github.io/CarFix/'
    );
    expect(normalizeWebsiteUrl('simonkolaaa.github.io/MQ/')).toBe(
      'https://simonkolaaa.github.io/MQ/'
    );
    expect(normalizeWebsiteUrl('http://example.com')).toBe('http://example.com/');
    expect(normalizeWebsiteUrl('javascript:alert(1)')).toBeNull();
    expect(normalizeWebsiteUrl('   ')).toBeNull();
    expect(normalizeWebsiteUrl(null)).toBeNull();
  });

  it('normalizes GitHub profile payloads with safe defaults', () => {
    const profile = normalizeGitHubProfile({
      login: 'simonkolaaa',
      name: 'Simon',
      bio: 'Periculum Facere',
      avatar_url: 'https://avatars.githubusercontent.com/u/145598100?v=4',
      public_repos: 24,
      followers: 5,
      following: 4,
      html_url: 'https://github.com/simonkolaaa',
    });

    expect(profile).toEqual({
      login: 'simonkolaaa',
      name: 'Simon',
      bio: 'Periculum Facere',
      avatarUrl: 'https://avatars.githubusercontent.com/u/145598100?v=4',
      publicRepos: 24,
      followers: 5,
      following: 4,
      htmlUrl: 'https://github.com/simonkolaaa',
    });

    expect(normalizeGitHubProfile(null)).toBeNull();
    expect(normalizeGitHubProfile({ message: 'Not Found' })).toBeNull();
  });

  it('resolves curated overrides, GitHub descriptions, and localized fallbacks', () => {
    expect(
      getRepoShortDescription(
        { name: 'CarFix', description: null, language: 'TypeScript' },
        'it'
      )
    ).toContain('Showroom 3D WebGL');

    expect(
      getRepoShortDescription(
        { name: 'MQ', description: 'Memorable-Quotes', language: 'TypeScript' },
        'en'
      )
    ).toContain('Triptych');

    expect(
      getRepoShortDescription(
        { name: 'custom-tool', description: 'A custom CLI utility.', language: 'Rust' },
        'en'
      )
    ).toBe('A custom CLI utility.');

    expect(
      getRepoShortDescription(
        { name: 'new-repo', description: null, language: 'Python' },
        'it'
      )
    ).toBe('Progetto Python pubblico su GitHub.');
  });

  it('filters profile/archived repos, sorts descending, propagates websiteUrl, and limits to 6', () => {
    const sample = [
      {
        name: 'simonkolaaa',
        owner: { login: 'simonkolaaa' },
        html_url: 'https://github.com/simonkolaaa/simonkolaaa',
        pushed_at: '2026-12-25T12:00:00Z',
        archived: false,
      },
      {
        name: 'old-archived',
        owner: { login: 'simonkolaaa' },
        html_url: 'https://github.com/simonkolaaa/old-archived',
        pushed_at: '2026-12-24T12:00:00Z',
        archived: true,
      },
      {
        name: 'repo-1',
        owner: { login: 'simonkolaaa' },
        html_url: 'https://github.com/simonkolaaa/repo-1',
        pushed_at: '2026-12-01T10:00:00Z',
        description: null,
        homepage: '',
        language: null,
        stargazers_count: 2,
        fork: false,
      },
      {
        name: 'CarFix',
        owner: { login: 'simonkolaaa' },
        html_url: 'https://github.com/simonkolaaa/CarFix',
        homepage: 'https://simonkolaaa.github.io/CarFix/',
        pushed_at: '2026-12-20T10:00:00Z',
        description: null,
        language: 'TypeScript',
        stargazers_count: 5,
        fork: false,
      },
      {
        name: 'MQ',
        owner: { login: 'simonkolaaa' },
        html_url: 'https://github.com/simonkolaaa/MQ',
        homepage: 'https://simonkolaaa.github.io/MQ/',
        pushed_at: '2026-12-18T10:00:00Z',
        language: 'TypeScript',
      },
      {
        name: 'repo-4',
        owner: { login: 'simonkolaaa' },
        html_url: 'https://github.com/simonkolaaa/repo-4',
        pushed_at: '2026-12-15T10:00:00Z',
        language: 'Python',
      },
      {
        name: 'repo-5',
        owner: { login: 'simonkolaaa' },
        html_url: 'https://github.com/simonkolaaa/repo-5',
        pushed_at: '2026-12-10T10:00:00Z',
        language: 'Go',
      },
      {
        name: 'repo-6',
        owner: { login: 'simonkolaaa' },
        html_url: 'https://github.com/simonkolaaa/repo-6',
        pushed_at: '2026-12-05T10:00:00Z',
        language: 'HTML',
      },
      {
        name: 'repo-7',
        owner: { login: 'simonkolaaa' },
        html_url: 'https://github.com/simonkolaaa/repo-7',
        pushed_at: '2026-11-28T10:00:00Z',
        language: 'CSS',
      },
    ];

    const normalized = normalizeGitHubRepos(sample, 6);
    expect(normalized).toHaveLength(6);
    expect(normalized.map((r) => r.name)).toEqual([
      'CarFix',
      'MQ',
      'repo-4',
      'repo-5',
      'repo-6',
      'repo-1',
    ]);
    expect(normalized[0].websiteUrl).toBe('https://simonkolaaa.github.io/CarFix/');
    expect(normalized[1].websiteUrl).toBe('https://simonkolaaa.github.io/MQ/');
    expect(normalized[5].websiteUrl).toBeNull();
    expect(normalized[0].stars).toBe(5);
    expect(normalized[0].iconKey).toBe('typescript');
    expect(normalized[5].description).toBeNull();
    expect(normalized[5].language).toBe('Repository');
    expect(normalized[5].iconKey).toBe('github');
  });

  it('returns an empty array for invalid payloads', () => {
    expect(normalizeGitHubRepos(null)).toEqual([]);
    expect(normalizeGitHubRepos({ message: 'API rate limit exceeded' })).toEqual([]);
    expect(normalizeGitHubRepos([], 6)).toEqual([]);
  });

  it('formats repo updated dates concisely in IT and EN', () => {
    expect(formatRepoUpdatedDate('2026-12-18T23:59:24Z', 'it')).toBe('Dic 2026');
    expect(formatRepoUpdatedDate('2026-12-18T23:59:24Z', 'en')).toBe('Dec 2026');
    expect(formatRepoUpdatedDate('2026-05-08T10:52:40Z', 'it')).toBe('Mag 2026');
    expect(formatRepoUpdatedDate('invalid-date', 'en')).toBe('');
    expect(formatRepoUpdatedDate(null, 'it')).toBe('');
  });
});
