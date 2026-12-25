import { describe, expect, it } from 'vitest';
import {
  getRouteTitle,
  isSpaRoutePath,
  matchRoute,
  normalizeBasePath,
  normalizePath,
  stripBasePath,
  withBasePath,
} from './router';

const PROJECT_IDS = [
  'paperclip-ai',
  'simon-kola-design',
  'high-performance-systems',
] as const;

describe('pure multi-page router', () => {
  it('normalizes trailing slashes, uppercase, and query strings', () => {
    expect(normalizePath('/')).toBe('/');
    expect(normalizePath('/Progetti/')).toBe('/progetti');
    expect(normalizePath('/chi-sono?foo=1#top')).toBe('/chi-sono');
    expect(normalizePath('//progetti///paperclip-ai/')).toBe('/progetti/paperclip-ai');
  });

  it('matches all primary routes and index.html', () => {
    expect(matchRoute('/', PROJECT_IDS)).toEqual({ page: 'home' });
    expect(matchRoute('/index.html', PROJECT_IDS)).toEqual({ page: 'home' });
    expect(matchRoute('/chi-sono', PROJECT_IDS)).toEqual({ page: 'about' });
    expect(matchRoute('/progetti/', PROJECT_IDS)).toEqual({ page: 'projects' });
    expect(matchRoute('/competenze', PROJECT_IDS)).toEqual({ page: 'skills' });
    expect(matchRoute('/contatti', PROJECT_IDS)).toEqual({ page: 'contact' });
  });

  it('matches valid project detail slugs and rejects invalid ones', () => {
    expect(matchRoute('/progetti/paperclip-ai', PROJECT_IDS)).toEqual({
      page: 'project-detail',
      id: 'paperclip-ai',
    });
    expect(matchRoute('/progetti/unknown-slug', PROJECT_IDS)).toEqual({
      page: 'not-found',
    });
    expect(matchRoute('/progetti/paperclip-ai/extra', PROJECT_IDS)).toEqual({
      page: 'not-found',
    });
  });

  it('returns not-found for unknown paths', () => {
    expect(matchRoute('/random-page', PROJECT_IDS)).toEqual({ page: 'not-found' });
    expect(isSpaRoutePath('/random-page', PROJECT_IDS)).toBe(false);
    expect(isSpaRoutePath('/progetti/simon-kola-design', PROJECT_IDS)).toBe(true);
  });

  it('formats localized titles for each route', () => {
    expect(getRouteTitle({ page: 'home' }, 'it')).toContain('Simon Kola');
    expect(getRouteTitle({ page: 'about' }, 'it')).toBe('Chi Sono — Simon Kola');
    expect(getRouteTitle({ page: 'about' }, 'en')).toBe('About — Simon Kola');
    expect(
      getRouteTitle({ page: 'project-detail', id: 'paperclip-ai' }, 'en', 'Paperclip AI')
    ).toBe('Paperclip AI — Simon Kola');
    expect(getRouteTitle({ page: 'not-found' }, 'it')).toBe('404 — Simon Kola');
  });

  it('handles root and subpath base paths cleanly', () => {
    expect(normalizeBasePath('/')).toBe('');
    expect(normalizeBasePath('')).toBe('');
    expect(normalizeBasePath('/new-portfolio/')).toBe('/new-portfolio');
    expect(normalizeBasePath('new-portfolio/')).toBe('/new-portfolio');

    expect(stripBasePath('/new-portfolio', '/new-portfolio/')).toBe('/');
    expect(stripBasePath('/new-portfolio/', '/new-portfolio/')).toBe('/');
    expect(stripBasePath('/new-portfolio/progetti/paperclip-ai', '/new-portfolio/')).toBe(
      '/progetti/paperclip-ai'
    );
    expect(stripBasePath('/new-portfolio-other/progetti', '/new-portfolio/')).toBe(
      '/new-portfolio-other/progetti'
    );
    expect(stripBasePath('/chi-sono', '/')).toBe('/chi-sono');

    expect(withBasePath('/', '/new-portfolio/')).toBe('/new-portfolio/');
    expect(withBasePath('/progetti', '/new-portfolio/')).toBe('/new-portfolio/progetti');
    expect(withBasePath('/simonkola.png', '/new-portfolio/')).toBe(
      '/new-portfolio/simonkola.png'
    );
    expect(withBasePath('/progetti', '/')).toBe('/progetti');
    expect(withBasePath('/', '')).toBe('/');
  });
});
