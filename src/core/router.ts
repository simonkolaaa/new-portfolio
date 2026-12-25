export type AppRoute =
  | { page: 'home' }
  | { page: 'about' }
  | { page: 'projects' }
  | { page: 'project-detail'; id: string }
  | { page: 'skills' }
  | { page: 'contact' }
  | { page: 'not-found' };

export const SPA_REDIRECT_KEY = 'sk_spa_redirect';

export function normalizeBasePath(base?: string): string {
  const clean = (base ?? '').trim().replace(/\/+$/, '');
  if (!clean || clean === '/') return '';
  const collapsed = clean.replace(/\/+/g, '/');
  return collapsed.startsWith('/') ? collapsed : `/${collapsed}`;
}

export function stripBasePath(pathname: string, basePath?: string): string {
  const base = normalizeBasePath(basePath);
  const raw = pathname.split('?')[0].split('#')[0].trim();
  if (!base) {
    return normalizePath(raw);
  }
  const lowerRaw = raw.toLowerCase();
  const lowerBase = base.toLowerCase();
  if (lowerRaw === lowerBase) {
    return '/';
  }
  if (lowerRaw.startsWith(`${lowerBase}/`)) {
    return normalizePath(raw.slice(base.length));
  }
  return normalizePath(raw);
}

export function withBasePath(appPath: string, basePath?: string): string {
  const base = normalizeBasePath(basePath);
  if (/^https?:\/\//i.test(appPath)) return appPath;
  const trimmed = appPath.trim();
  const withLeadingSlash = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  if (!base) return withLeadingSlash;
  if (withLeadingSlash === '/') return `${base}/`;
  return `${base}${withLeadingSlash}`;
}

export function normalizePath(pathname: string): string {
  const clean = pathname.split('?')[0].split('#')[0].trim().toLowerCase();
  if (!clean || clean === '/') return '/';
  const collapsed = clean.replace(/\/+/g, '/');
  return collapsed.endsWith('/') ? collapsed.slice(0, -1) : collapsed;
}

export function matchRoute(
  pathname: string,
  validProjectIds: readonly string[]
): AppRoute {
  const path = normalizePath(pathname);

  if (path === '/' || path === '/index.html') return { page: 'home' };
  if (path === '/chi-sono') return { page: 'about' };
  if (path === '/progetti') return { page: 'projects' };
  if (path === '/competenze') return { page: 'skills' };
  if (path === '/contatti') return { page: 'contact' };

  if (path.startsWith('/progetti/')) {
    const id = path.slice('/progetti/'.length);
    if (id && !id.includes('/') && validProjectIds.includes(id)) {
      return { page: 'project-detail', id };
    }
    return { page: 'not-found' };
  }

  return { page: 'not-found' };
}

export function isSpaRoutePath(
  pathname: string,
  validProjectIds: readonly string[]
): boolean {
  return matchRoute(pathname, validProjectIds).page !== 'not-found';
}

export function getRouteTitle(
  route: AppRoute,
  lang: 'it' | 'en',
  projectTitle?: string
): string {
  const base = 'Simon Kola';
  switch (route.page) {
    case 'home':
      return `${base} — Software Developer & AI Architect`;
    case 'about':
      return `${lang === 'it' ? 'Chi Sono' : 'About'} — ${base}`;
    case 'projects':
      return `${lang === 'it' ? 'Progetti' : 'Projects'} — ${base}`;
    case 'project-detail':
      return `${projectTitle || 'Case Study'} — ${base}`;
    case 'skills':
      return `${lang === 'it' ? 'Competenze' : 'Skills'} — ${base}`;
    case 'contact':
      return `${lang === 'it' ? 'Contatti' : 'Contact'} — ${base}`;
    case 'not-found':
      return `404 — ${base}`;
  }
}
