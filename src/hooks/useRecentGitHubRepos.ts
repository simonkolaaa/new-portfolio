import { useCallback, useEffect, useState } from 'react';
import { assetUrl, GITHUB_PROFILE_API_URL, GITHUB_REPOS_API_URL, GITHUB_URL } from '../consts';
import {
  LiveGitHubProfile,
  LiveGitHubRepo,
  normalizeGitHubProfile,
  normalizeGitHubRepos,
  normalizeWebsiteUrl,
} from '../core/github';
import { Language, SITE_DATA } from '../data/site-data';

const CACHE_KEY = 'sk_gh_bundle_v2';
const CACHE_TTL_MS = 5 * 60 * 1000;

interface CachedBundle {
  timestamp: number;
  profile: LiveGitHubProfile | null;
  repos: LiveGitHubRepo[];
}

const FALLBACK_PROFILE: LiveGitHubProfile = {
  login: 'simonkolaaa',
  name: 'Simon',
  bio: 'Periculum Facere',
  avatarUrl: assetUrl('/simonkola.png'),
  publicRepos: 24,
  followers: 5,
  following: 4,
  htmlUrl: GITHUB_URL,
};

function getFallbackRepos(language: Language): LiveGitHubRepo[] {
  return SITE_DATA.githubRepos.slice(0, 6).map((repo) => ({
    name: repo.name,
    owner: repo.owner,
    description: repo.description[language],
    websiteUrl: repo.url.includes('github.com') ? null : normalizeWebsiteUrl(repo.url),
    language: repo.language,
    iconKey: repo.iconKey,
    url: repo.url,
    pushedAt: null,
    stars: 0,
    isFork: false,
  }));
}

function readCache(): CachedBundle | null {
  try {
    if (typeof window === 'undefined') return null;
    const raw = window.sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedBundle;
    if (
      !parsed ||
      typeof parsed.timestamp !== 'number' ||
      !Array.isArray(parsed.repos) ||
      parsed.repos.length === 0
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function writeCache(profile: LiveGitHubProfile | null, repos: LiveGitHubRepo[]): void {
  try {
    if (typeof window === 'undefined') return;
    const payload: CachedBundle = {
      timestamp: Date.now(),
      profile,
      repos,
    };
    window.sessionStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore sessionStorage restrictions
  }
}

export function useRecentGitHubRepos(language: Language) {
  const initialCache = readCache();
  const [profile, setProfile] = useState<LiveGitHubProfile>(
    () => initialCache?.profile ?? FALLBACK_PROFILE
  );
  const [repos, setRepos] = useState<LiveGitHubRepo[]>(() => initialCache?.repos ?? []);
  const [loading, setLoading] = useState<boolean>(() => initialCache === null);
  const [source, setSource] = useState<'live' | 'fallback'>(() =>
    initialCache ? 'live' : 'fallback'
  );

  const loadBundle = useCallback(
    async (signal: AbortSignal) => {
      const cached = readCache();
      const isFresh = cached !== null && Date.now() - cached.timestamp <= CACHE_TTL_MS;

      if (cached) {
        if (cached.profile) setProfile(cached.profile);
        setRepos(cached.repos);
        setSource('live');
        setLoading(false);
        if (isFresh) return;
      }

      try {
        const headers = { Accept: 'application/vnd.github+json' };
        const [profileRes, reposRes] = await Promise.allSettled([
          fetch(GITHUB_PROFILE_API_URL, { headers, signal }),
          fetch(GITHUB_REPOS_API_URL, { headers, signal }),
        ]);

        let nextProfile: LiveGitHubProfile | null = cached?.profile ?? null;
        if (profileRes.status === 'fulfilled' && profileRes.value.ok) {
          const parsedProfile = normalizeGitHubProfile(await profileRes.value.json());
          if (parsedProfile) {
            const resolvedProfile =
              parsedProfile.avatarUrl === '/simonkola.png'
                ? { ...parsedProfile, avatarUrl: assetUrl('/simonkola.png') }
                : parsedProfile;
            nextProfile = resolvedProfile;
            setProfile(resolvedProfile);
          }
        }

        if (reposRes.status === 'fulfilled' && reposRes.value.ok) {
          const normalizedRepos = normalizeGitHubRepos(await reposRes.value.json(), 6);
          if (normalizedRepos.length > 0) {
            setRepos(normalizedRepos);
            setSource('live');
            writeCache(nextProfile, normalizedRepos);
          } else if (!cached) {
            setRepos(getFallbackRepos(language));
            setSource('fallback');
          }
        } else if (!cached) {
          setRepos(getFallbackRepos(language));
          setSource('fallback');
        }
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        if (!cached) {
          setRepos((prev) => (prev.length > 0 ? prev : getFallbackRepos(language)));
          setSource((prev) => (prev === 'live' ? 'live' : 'fallback'));
        }
      } finally {
        if (!signal.aborted) {
          setLoading(false);
        }
      }
    },
    [language]
  );

  useEffect(() => {
    const controller = new AbortController();
    void loadBundle(controller.signal);
    return () => controller.abort();
  }, [loadBundle]);

  return { profile, repos, loading, source };
}
