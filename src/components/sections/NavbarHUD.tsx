import React, { useEffect, useState } from 'react';
import { Github, Globe, ArrowUpRight, Menu, X, Sun, Moon, Monitor } from 'lucide-react';
import { OWNER_NAME, GITHUB_URL } from '../../consts';
import { useExperience } from '../../context/ExperienceContext';
import { RouteLink, useRouter } from '../../context/RouterContext';

export const NavbarHUD: React.FC = () => {
  const { preset, themeMode, cycleTheme, language, setLanguage, interactionRef } =
    useExperience();
  const { route } = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    let rafId: number;
    const tick = () => {
      setScrollPct(Math.round(interactionRef.current.scrollProgress * 100));
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [interactionRef]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const navItems = [
    { to: '/', key: 'home', label: 'Home' },
    { to: '/chi-sono', key: 'about', label: language === 'it' ? 'Chi sono' : 'About' },
    { to: '/progetti', key: 'projects', label: language === 'it' ? 'Progetti' : 'Projects' },
    { to: '/competenze', key: 'skills', label: language === 'it' ? 'Competenze' : 'Skills' },
    { to: '/contatti', key: 'contact', label: language === 'it' ? 'Contatti' : 'Contact' },
  ] as const;

  const isActive = (key: string) => {
    if (key === 'projects' && route.page === 'project-detail') return true;
    return route.page === key;
  };

  const themeLabel =
    themeMode === 'system' ? 'SYS' : themeMode === 'dark' ? 'DARK' : 'LIGHT';
  const ThemeIcon = themeMode === 'system' ? Monitor : themeMode === 'dark' ? Moon : Sun;

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 md:px-10 py-3 md:py-4 pointer-events-none">
      <div
        className="relative max-w-6xl mx-auto overflow-hidden border backdrop-blur-xl pointer-events-auto transition-colors duration-200 shadow-sm"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
          borderRadius: preset.typography.borderRadius,
        }}
      >
        <div className="flex items-center justify-between px-4 py-1.5">
          {/* Brand */}
          <RouteLink
            to="/"
            className="font-display text-sm md:text-base font-bold tracking-tight text-[var(--color-text)] min-h-[44px] flex items-center gap-2 whitespace-nowrap"
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: 'var(--color-accent)' }}
              aria-hidden="true"
            />
            <span>{OWNER_NAME}</span>
          </RouteLink>

          {/* Desktop Dedicated Page Navigation */}
          <nav
            aria-label={language === 'it' ? 'Navigazione principale' : 'Main navigation'}
            className="hidden lg:flex items-center gap-1 text-sm"
          >
            {navItems.map((item) => {
              const active = isActive(item.key);
              return (
                <RouteLink
                  key={item.to}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className="px-3.5 py-2 rounded-lg transition-colors font-medium"
                  style={{
                    color: active ? 'var(--color-text)' : 'var(--color-muted)',
                    backgroundColor: active ? 'var(--color-panel-subtle)' : 'transparent',
                  }}
                >
                  {item.label}
                </RouteLink>
              );
            })}
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-2 font-mono text-xs">
            <button
              type="button"
              onClick={cycleTheme}
              aria-label={
                language === 'it'
                  ? `Cambia tema (attuale: ${themeLabel})`
                  : `Switch theme (current: ${themeLabel})`
              }
              title={`Theme: ${themeLabel}`}
              className="flex items-center gap-1.5 px-2.5 min-h-[44px] border text-[11px] hover:border-[var(--color-accent)] transition-colors"
              style={{ borderColor: 'var(--color-border)', borderRadius: '8px' }}
            >
              <ThemeIcon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{themeLabel}</span>
            </button>

            <button
              type="button"
              onClick={() => setLanguage(language === 'it' ? 'en' : 'it')}
              aria-label={language === 'it' ? 'Switch to English' : 'Passa all’italiano'}
              className="flex items-center gap-1.5 px-2.5 min-h-[44px] border text-[11px] hover:border-[var(--color-accent)] transition-colors"
              style={{ borderColor: 'var(--color-border)', borderRadius: '8px' }}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{language.toUpperCase()}</span>
            </button>

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 px-3 min-h-[44px] font-sans text-xs font-medium transition-opacity hover:opacity-90"
              style={{
                backgroundColor: 'var(--color-accent)',
                color: 'var(--color-on-accent)',
                borderRadius: '8px',
              }}
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-controls="mobile-nav-drawer"
              aria-expanded={menuOpen}
              aria-label={
                menuOpen
                  ? language === 'it'
                    ? 'Chiudi menu'
                    : 'Close menu'
                  : language === 'it'
                    ? 'Apri menu'
                    : 'Open menu'
              }
              className="lg:hidden flex items-center justify-center min-h-[44px] min-w-[44px] border hover:border-[var(--color-accent)] transition-colors"
              style={{
                borderColor: menuOpen ? 'var(--color-accent)' : 'var(--color-border)',
                borderRadius: '8px',
              }}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Hairline Scroll Progress Bar */}
        <div
          aria-hidden="true"
          className="h-[2px] transition-all duration-100"
          style={{
            width: `${scrollPct}%`,
            backgroundColor: 'var(--color-accent)',
            opacity: scrollPct > 1 ? 0.85 : 0,
          }}
        />
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/45 backdrop-blur-sm pointer-events-auto lg:hidden z-30"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
          <nav
            id="mobile-nav-drawer"
            aria-label={language === 'it' ? 'Menu mobile' : 'Mobile menu'}
            className="relative z-40 mt-2 max-w-6xl mx-auto p-3 border backdrop-blur-xl pointer-events-auto lg:hidden space-y-1 shadow-xl"
            style={{
              backgroundColor: 'var(--color-surface-elevated)',
              borderColor: 'var(--color-border)',
              borderRadius: preset.typography.borderRadius,
            }}
          >
            {navItems.map((item) => {
              const active = isActive(item.key);
              return (
                <RouteLink
                  key={item.to}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between px-4 min-h-[44px] text-sm font-medium rounded-lg transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--color-panel-subtle)' : 'transparent',
                    color: active ? 'var(--color-accent)' : 'var(--color-text)',
                  }}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-70" />
                </RouteLink>
              );
            })}
            <div className="pt-2 mt-2 border-t border-[var(--color-border)]">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center gap-2 px-4 min-h-[44px] text-sm font-medium rounded-lg"
                style={{
                  backgroundColor: 'var(--color-accent)',
                  color: 'var(--color-on-accent)',
                }}
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
            </div>
          </nav>
        </>
      )}
    </header>
  );
};
