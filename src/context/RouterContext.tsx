import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { APP_BASE } from '../consts';
import {
  AppRoute,
  SPA_REDIRECT_KEY,
  getRouteTitle,
  matchRoute,
  normalizePath,
  stripBasePath,
  withBasePath,
} from '../core/router';
import { SITE_DATA } from '../data/site-data';
import { useExperience } from './ExperienceContext';

const VALID_PROJECT_IDS = SITE_DATA.selectedWorks.map((w) => w.id);

interface RouterContextValue {
  pathname: string;
  route: AppRoute;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { language, triggerWavePulse } = useExperience();

  const [pathname, setPathname] = useState<string>(() => {
    if (typeof window === 'undefined') return '/';
    try {
      const redirected = window.sessionStorage.getItem(SPA_REDIRECT_KEY);
      if (redirected) {
        window.sessionStorage.removeItem(SPA_REDIRECT_KEY);
        const appPath = stripBasePath(redirected, APP_BASE);
        const searchIdx = redirected.indexOf('?');
        const search = searchIdx >= 0 ? redirected.slice(searchIdx) : '';
        window.history.replaceState(null, '', `${withBasePath(appPath, APP_BASE)}${search}`);
        return appPath;
      }
    } catch {
      // Ignore restricted sessionStorage errors
    }
    return stripBasePath(window.location.pathname, APP_BASE);
  });

  const route = matchRoute(pathname, VALID_PROJECT_IDS);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onPopState = () => {
      setPathname(stripBasePath(window.location.pathname, APP_BASE));
      triggerWavePulse(0.6);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [triggerWavePulse]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const projectTitle =
      route.page === 'project-detail'
        ? SITE_DATA.selectedWorks.find((w) => w.id === route.id)?.title
        : undefined;
    document.title = getRouteTitle(route, language, projectTitle);
  }, [route, language]);

  const navigate = useCallback(
    (to: string) => {
      if (typeof window === 'undefined') return;
      const target = normalizePath(to);
      if (target === pathname) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      window.history.pushState(null, '', withBasePath(target, APP_BASE));
      setPathname(target);
      window.scrollTo({ top: 0, behavior: 'auto' });
      triggerWavePulse(0.85);
    },
    [pathname, triggerWavePulse]
  );

  return (
    <RouterContext.Provider value={{ pathname, route, navigate }}>
      {children}
    </RouterContext.Provider>
  );
};

export const useRouter = (): RouterContextValue => {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
};

interface RouteLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  children: React.ReactNode;
}

export const RouteLink: React.FC<RouteLinkProps> = ({
  to,
  onClick,
  children,
  ...rest
}) => {
  const { navigate } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    ) {
      return;
    }
    e.preventDefault();
    navigate(to);
  };

  return (
    <a href={withBasePath(to, APP_BASE)} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
};
