import type { Language, TechIconKey } from '../data/site-data';

export interface GitHubApiProfile {
  login?: string | null;
  name?: string | null;
  bio?: string | null;
  avatar_url?: string | null;
  public_repos?: number | null;
  followers?: number | null;
  following?: number | null;
  html_url?: string | null;
}

export interface LiveGitHubProfile {
  login: string;
  name: string;
  bio: string | null;
  avatarUrl: string;
  publicRepos: number;
  followers: number;
  following: number;
  htmlUrl: string;
}

export interface GitHubApiRepo {
  name?: string | null;
  owner?: { login?: string | null } | null;
  description?: string | null;
  homepage?: string | null;
  language?: string | null;
  html_url?: string | null;
  pushed_at?: string | null;
  updated_at?: string | null;
  stargazers_count?: number | null;
  fork?: boolean | null;
  archived?: boolean | null;
}

export interface LiveGitHubRepo {
  name: string;
  owner: string;
  description: string | null;
  websiteUrl: string | null;
  language: string;
  iconKey: TechIconKey;
  url: string;
  pushedAt: string | null;
  stars: number;
  isFork: boolean;
}

const REPO_DESCRIPTION_OVERRIDES: Record<string, { it: string; en: string }> = {
  'new-portfolio': {
    it: 'Portfolio personale multi-pagina in React, TypeScript, Three.js/WebGL e GitHub Actions.',
    en: 'Multi-page personal portfolio built with React, TypeScript, Three.js/WebGL, and GitHub Actions.',
  },
  strutture: {
    it: 'Raccolta di appunti di informatica e scheletri di progetto full-stack (Flask, React, Astro, Docker).',
    en: 'Collection of Computer Science notes and full-stack project templates (Flask, React, Astro, Docker).',
  },
  'firma-mail': {
    it: 'Asset grafici e firma digitale email per comunicazioni professionali.',
    en: 'Graphic assets and digital email signature for professional correspondence.',
  },
  carfix: {
    it: 'Showroom 3D WebGL e garage interattivo con 135 configurazioni auto, manutenzione e simulatore motore.',
    en: 'Interactive 3D WebGL car showroom and garage with 135 configs, maintenance tracker, and engine simulator.',
  },
  mq: {
    it: 'Web app di citazioni storiche, filosofiche e letterarie con Trittico giornaliero sincronizzato.',
    en: 'Daily historical, philosophical, and literary quotes web app with a synchronized Triptych.',
  },
  'web-scraper': {
    it: 'Tool di web scraping, crawling ed estrazione di dati strutturati in API.',
    en: 'Web scraping, crawling, and structured API data extraction tool.',
  },
  'rtk-simon': {
    it: 'CLI proxy in Rust che riduce il consumo di token LLM sui comandi di sviluppo.',
    en: 'Rust CLI proxy that reduces LLM token consumption on common dev commands.',
  },
  'developer-roadmap': {
    it: 'Piattaforma interattiva per orientarsi tra percorsi e tecnologie di sviluppo.',
    en: 'Interactive platform to explore developer learning paths and technologies.',
  },
};

export function normalizeWebsiteUrl(raw: string | null | undefined): string | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;

  const candidate =
    /^https?:\/\//i.test(trimmed) || trimmed.includes('://')
      ? trimmed
      : trimmed.includes('.') && !/\s/.test(trimmed)
        ? `https://${trimmed}`
        : '';

  if (!candidate) return null;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    if (!parsed.hostname || !parsed.hostname.includes('.')) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export function normalizeGitHubProfile(raw: unknown): LiveGitHubProfile | null {
  if (!raw || typeof raw !== 'object') return null;
  const data = raw as GitHubApiProfile;
  if (typeof data.login !== 'string' || !data.login.trim()) return null;
  if (typeof data.html_url !== 'string' || !data.html_url.trim()) return null;

  const login = data.login.trim();
  const name = typeof data.name === 'string' && data.name.trim() ? data.name.trim() : login;
  const bio = typeof data.bio === 'string' && data.bio.trim() ? data.bio.trim() : null;
  const avatarUrl =
    typeof data.avatar_url === 'string' && data.avatar_url.trim()
      ? data.avatar_url.trim()
      : '/simonkola.png';

  const toCount = (val: unknown) =>
    typeof val === 'number' && Number.isFinite(val) ? Math.max(0, Math.floor(val)) : 0;

  return {
    login,
    name,
    bio,
    avatarUrl,
    publicRepos: toCount(data.public_repos),
    followers: toCount(data.followers),
    following: toCount(data.following),
    htmlUrl: data.html_url.trim(),
  };
}

export function getRepoShortDescription(
  repo: Pick<LiveGitHubRepo, 'name' | 'description' | 'language'>,
  lang: Language
): string {
  const key = repo.name.trim().toLowerCase();
  const override = REPO_DESCRIPTION_OVERRIDES[key];
  if (override) {
    return override[lang];
  }
  if (typeof repo.description === 'string' && repo.description.trim()) {
    return repo.description.trim();
  }
  return lang === 'it'
    ? `Progetto ${repo.language} pubblico su GitHub.`
    : `Public ${repo.language} project on GitHub.`;
}

export function mapGitHubLanguageToIcon(lang: string | null | undefined): TechIconKey {
  const normalized = (lang ?? '').trim().toLowerCase();
  if (normalized === 'python' || normalized === 'jupyter notebook') return 'python';
  if (normalized === 'typescript' || normalized === 'tsx') return 'typescript';
  if (normalized === 'javascript' || normalized === 'jsx') return 'javascript';
  if (normalized === 'rust') return 'rust';
  if (normalized === 'go') return 'go';
  if (normalized === 'html' || normalized === 'html5') return 'html5';
  if (normalized === 'css' || normalized === 'scss' || normalized === 'sass') return 'css3';
  if (normalized === 'sql' || normalized === 'plpgsql' || normalized === 'tsql') return 'sql';
  if (normalized === 'dockerfile' || normalized === 'shell') return 'docker';
  return 'github';
}

function getRepoTimestamp(repo: GitHubApiRepo): number {
  const candidate = repo.pushed_at || repo.updated_at;
  if (!candidate) return 0;
  const ts = Date.parse(candidate);
  return Number.isFinite(ts) ? ts : 0;
}

export function normalizeGitHubRepos(
  raw: unknown,
  limit = 6,
  excludeNames: readonly string[] = ['simonkolaaa']
): LiveGitHubRepo[] {
  if (!Array.isArray(raw) || limit <= 0) {
    return [];
  }

  const excluded = new Set(excludeNames.map((n) => n.trim().toLowerCase()));

  const valid = raw.filter((item): item is GitHubApiRepo => {
    if (!item || typeof item !== 'object') return false;
    const repo = item as GitHubApiRepo;
    if (typeof repo.name !== 'string' || !repo.name.trim()) return false;
    if (typeof repo.html_url !== 'string' || !repo.html_url.trim()) return false;
    if (repo.archived === true) return false;
    if (excluded.has(repo.name.trim().toLowerCase())) return false;
    return true;
  });

  const sorted = [...valid].sort((a, b) => getRepoTimestamp(b) - getRepoTimestamp(a));

  return sorted.slice(0, limit).map((repo) => {
    const cleanLanguage =
      typeof repo.language === 'string' && repo.language.trim()
        ? repo.language.trim()
        : 'Repository';
    const cleanDescription =
      typeof repo.description === 'string' && repo.description.trim()
        ? repo.description.trim()
        : null;

    return {
      name: (repo.name ?? '').trim(),
      owner:
        repo.owner && typeof repo.owner.login === 'string' && repo.owner.login.trim()
          ? repo.owner.login.trim()
          : 'simonkolaaa',
      description: cleanDescription,
      websiteUrl: normalizeWebsiteUrl(repo.homepage),
      language: cleanLanguage,
      iconKey: mapGitHubLanguageToIcon(cleanLanguage),
      url: (repo.html_url ?? '').trim(),
      pushedAt: repo.pushed_at || repo.updated_at || null,
      stars:
        typeof repo.stargazers_count === 'number' && Number.isFinite(repo.stargazers_count)
          ? Math.max(0, Math.floor(repo.stargazers_count))
          : 0,
      isFork: repo.fork === true,
    };
  });
}

const MONTHS_IT = [
  'Gen',
  'Feb',
  'Mar',
  'Apr',
  'Mag',
  'Giu',
  'Lug',
  'Ago',
  'Set',
  'Ott',
  'Nov',
  'Dic',
] as const;

const MONTHS_EN = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

export function formatRepoUpdatedDate(iso: string | null, lang: Language): string {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  const months = lang === 'it' ? MONTHS_IT : MONTHS_EN;
  return `${months[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}
