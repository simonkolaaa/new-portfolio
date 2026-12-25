import React, { useEffect, useRef, useState } from 'react';
import {
  Github,
  Globe,
  ArrowUpRight,
  Menu,
  X,
  Sun,
  Moon,
  Monitor,
  SlidersHorizontal,
  RotateCcw,
} from 'lucide-react';
import { OWNER_NAME, GITHUB_URL } from '../../consts';
import { AESTHETIC_PRESETS, PresetId, ThemeMode } from '../../config/aestheticConfig';
import { useExperience } from '../../context/ExperienceContext';
import { RouteLink, useRouter } from '../../context/RouterContext';

const COLOR_PRESETS: PresetId[] = ['cobalt', 'violet', 'amber', 'crimson'];
const MONO_PRESET: PresetId = 'monochrome';

export const NavbarHUD: React.FC = () => {
  const {
    presetId,
    preset,
    resolvedTheme,
    themeMode,
    setThemeMode,
    setPresetId,
    updateShaderUniform,
    resetPresetUniforms,
    triggerWavePulse,
    language,
    setLanguage,
    interactionRef,
  } = useExperience();
  const { route } = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [styleOpen, setStyleOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const popoverRef = useRef<HTMLDivElement>(null);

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
    if (!menuOpen && !styleOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setStyleOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (styleOpen && popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setStyleOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('mousedown', onPointerDown);
    };
  }, [menuOpen, styleOpen]);

  const navItems = [
    { to: '/', key: 'home', label: 'Home' },
    { to: '/chi-sono', key: 'about', label: language === 'it' ? 'Chi sono' : 'About' },
    { to: '/progetti', key: 'projects', label: language === 'it' ? 'Progetti' : 'Projects' },
    { to: '/competenze', key: 'skills', label: language === 'it' ? 'Competenze' : 'Skills' },
  ] as const;

  const isActive = (key: string) => {
    if (key === 'projects' && route.page === 'project-detail') return true;
    return route.page === key;
  };

  const themeOptions: { mode: ThemeMode; label: string; Icon: React.FC<{ className?: string }> }[] =
    [
      { mode: 'system', label: 'Sys', Icon: Monitor },
      { mode: 'dark', label: 'Dark', Icon: Moon },
      { mode: 'light', label: 'Light', Icon: Sun },
    ];

  return (
    <>
      {/* Separate top-edge viewport scroll progress hairline (outside rounded navbar pill) */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 h-[2px] z-50 pointer-events-none transition-[width,opacity] duration-100"
        style={{
          width: `${scrollPct}%`,
          backgroundColor: 'var(--color-accent)',
          opacity: scrollPct > 1 ? 0.9 : 0,
        }}
      />

      {/* Full-width top safe-zone fade mask so scrolled content never peeks above floating navbar */}
      <div
        aria-hidden="true"
        className="fixed top-0 inset-x-0 h-24 z-30 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, var(--color-bg) 42%, color-mix(in srgb, var(--color-bg) 78%, transparent) 72%, transparent 100%)',
        }}
      />

      <header className="fixed top-0 left-0 right-0 z-40 px-4 md:px-10 py-3 md:py-4 pointer-events-none">
        <div
          className="relative max-w-6xl mx-auto border backdrop-blur-xl pointer-events-auto transition-colors duration-200 shadow-sm"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
            borderRadius: preset.typography.borderRadius,
          }}
        >
          <div className="flex items-center justify-between gap-3 px-4 py-1.5">
            {/* Brand */}
            <RouteLink
              to="/"
              className="font-display text-sm md:text-base font-bold tracking-tight text-[var(--color-text)] min-h-[44px] flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: 'var(--color-accent)' }}
                aria-hidden="true"
              />
              <span>{OWNER_NAME}</span>
            </RouteLink>

            {/* Centered Dedicated Page Navigation (4 clean routes) */}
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
                    className="px-3.5 py-2 rounded-lg transition-colors font-medium whitespace-nowrap"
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

            {/* Right Controls: Consolidated Appearance Popover, IT/EN, GitHub Icon, Contattami CTA */}
            <div className="flex items-center gap-2 font-sans text-xs shrink-0">
              {/* Consolidated Aspetto / Style + Theme Popover */}
              <div ref={popoverRef} className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setStyleOpen((prev) => !prev);
                    setMenuOpen(false);
                  }}
                  aria-expanded={styleOpen}
                  aria-haspopup="true"
                  aria-label={language === 'it' ? 'Aspetto e tema' : 'Appearance and theme'}
                  title={language === 'it' ? 'Aspetto e tema' : 'Appearance and theme'}
                  className="flex items-center justify-center gap-1.5 min-h-[44px] px-2.5 border text-xs font-medium hover:border-[var(--color-accent)] transition-colors"
                  style={{
                    borderColor: styleOpen ? 'var(--color-accent)' : 'var(--color-border)',
                    backgroundColor: styleOpen ? 'var(--color-panel-subtle)' : 'transparent',
                    borderRadius: '8px',
                  }}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                  <span className="hidden sm:inline">
                    {language === 'it' ? 'Aspetto' : 'Style'}
                  </span>
                </button>

                {styleOpen && (
                  <div
                    role="dialog"
                    aria-label={language === 'it' ? 'Preferenze aspetto' : 'Appearance preferences'}
                    className="fixed right-4 top-[76px] sm:absolute sm:top-auto sm:right-0 sm:mt-2.5 w-[min(280px,calc(100vw-2rem))] border backdrop-blur-xl shadow-2xl overflow-hidden z-50"
                    style={{
                      backgroundColor: 'var(--color-surface-elevated)',
                      borderColor: 'var(--color-border)',
                      borderRadius: preset.typography.borderRadius,
                    }}
                  >
                    <div className="px-3.5 py-2.5 border-b border-[var(--color-border)] flex items-center justify-between">
                      <span className="text-xs font-semibold text-[var(--color-text)]">
                        {language === 'it' ? 'Aspetto' : 'Appearance'}
                      </span>
                      <button
                        type="button"
                        onClick={() => setStyleOpen(false)}
                        aria-label={language === 'it' ? 'Chiudi pannello aspetto' : 'Close appearance panel'}
                        className="p-1 text-[var(--color-muted)] hover:text-[var(--color-text)]"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="p-3.5 space-y-3.5">
                      {/* Theme Mode */}
                      <div className="space-y-1.5">
                        <span className="block text-[11px] font-medium text-[var(--color-muted)]">
                          {language === 'it' ? 'Tema' : 'Theme'}
                        </span>
                        <div className="grid grid-cols-3 gap-1.5">
                          {themeOptions.map(({ mode, label, Icon }) => {
                            const active = themeMode === mode;
                            return (
                              <button
                                key={mode}
                                type="button"
                                onClick={() => setThemeMode(mode)}
                                className="py-2 px-2 text-[11px] font-medium border rounded-md flex items-center justify-center gap-1.5 transition-colors"
                                style={{
                                  borderColor: active
                                    ? 'var(--color-accent)'
                                    : 'var(--color-border)',
                                  backgroundColor: active
                                    ? 'var(--color-panel-subtle)'
                                    : 'transparent',
                                  color: active ? 'var(--color-text)' : 'var(--color-muted)',
                                }}
                              >
                                <Icon className="w-3.5 h-3.5" />
                                <span>{label}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Color Presets */}
                      <div className="space-y-1.5">
                        <span className="block text-[11px] font-medium text-[var(--color-muted)]">
                          {language === 'it' ? 'Accento' : 'Accent'}
                        </span>
                        <div className="grid grid-cols-2 gap-1.5">
                          {COLOR_PRESETS.map((id) => {
                            const item = AESTHETIC_PRESETS[id];
                            const pal = item.palettes[resolvedTheme];
                            const active = id === presetId;
                            return (
                              <button
                                key={id}
                                type="button"
                                onClick={() => setPresetId(id)}
                                className="py-2 px-2 text-[11px] font-medium border rounded-md flex items-center justify-center gap-1.5 transition-colors"
                                style={{
                                  borderColor: active ? pal.accent : 'var(--color-border)',
                                  backgroundColor: active
                                    ? 'var(--color-panel-subtle)'
                                    : 'transparent',
                                  color: active ? 'var(--color-text)' : 'var(--color-muted)',
                                }}
                              >
                                <span
                                  className="w-2 h-2 rounded-full shrink-0"
                                  style={{ backgroundColor: pal.accent }}
                                />
                                <span>{item.name}</span>
                              </button>
                            );
                          })}
                          {(() => {
                            const item = AESTHETIC_PRESETS[MONO_PRESET];
                            const pal = item.palettes[resolvedTheme];
                            const active = MONO_PRESET === presetId;
                            return (
                              <button
                                key={MONO_PRESET}
                                type="button"
                                onClick={() => setPresetId(MONO_PRESET)}
                                className="col-span-2 py-2 px-2 text-[11px] font-medium border rounded-md flex items-center justify-center gap-1.5 transition-colors"
                                style={{
                                  borderColor: active ? pal.accent : 'var(--color-border)',
                                  backgroundColor: active
                                    ? 'var(--color-panel-subtle)'
                                    : 'transparent',
                                  color: active ? 'var(--color-text)' : 'var(--color-muted)',
                                }}
                              >
                                <span
                                  className="w-2 h-2 rounded-full shrink-0 border border-[var(--color-border)]"
                                  style={{ backgroundColor: pal.accent }}
                                />
                                <span>{item.name}</span>
                              </button>
                            );
                          })()}
                        </div>
                      </div>

                      {/* Subtle Wave Motion Slider */}
                      <label className="block space-y-1">
                        <div className="flex justify-between text-[11px] text-[var(--color-muted)]">
                          <span>{language === 'it' ? 'Intensità onda' : 'Wave motion'}</span>
                          <span className="font-mono text-[10px]">
                            {preset.shaderUniforms.uWaveAmplitude.toFixed(2)}
                          </span>
                        </div>
                        <input
                          type="range"
                          min="0.1"
                          max="1.0"
                          step="0.05"
                          value={preset.shaderUniforms.uWaveAmplitude}
                          onChange={(e) => {
                            updateShaderUniform('uWaveAmplitude', parseFloat(e.target.value));
                            triggerWavePulse(0.5);
                          }}
                          className="w-full accent-[var(--color-accent)] h-1.5 cursor-pointer"
                        />
                      </label>

                      <button
                        type="button"
                        onClick={resetPresetUniforms}
                        className="w-full py-1.5 text-[11px] font-medium border rounded-md text-[var(--color-muted)] hover:text-[var(--color-text)] flex items-center justify-center gap-1.5"
                        style={{ borderColor: 'var(--color-border)' }}
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Reset</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Language Toggle */}
              <button
                type="button"
                onClick={() => setLanguage(language === 'it' ? 'en' : 'it')}
                aria-label={language === 'it' ? 'Switch to English' : 'Passa all’italiano'}
                className="flex items-center gap-1.5 px-2.5 min-h-[44px] border text-xs font-medium hover:border-[var(--color-accent)] transition-colors"
                style={{ borderColor: 'var(--color-border)', borderRadius: '8px' }}
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{language.toUpperCase()}</span>
              </button>

              {/* Secondary Icon-Only GitHub Link */}
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className="hidden sm:flex items-center justify-center min-h-[44px] min-w-[44px] border text-[var(--color-muted)] hover:text-[var(--color-text)] hover:border-[var(--color-accent)] transition-colors"
                style={{ borderColor: 'var(--color-border)', borderRadius: '8px' }}
              >
                <Github className="w-4 h-4" />
              </a>

              {/* Primary Internal Conversion CTA: Contattami */}
              <RouteLink
                to="/contatti"
                aria-current={route.page === 'contact' ? 'page' : undefined}
                className="hidden sm:flex items-center gap-1.5 px-4 min-h-[44px] text-xs font-semibold whitespace-nowrap transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: 'var(--color-text)',
                  color: 'var(--color-bg)',
                  borderRadius: '8px',
                }}
              >
                <span>{language === 'it' ? 'Contattami' : 'Contact'}</span>
              </RouteLink>

              {/* Mobile Hamburger */}
              <button
                type="button"
                onClick={() => {
                  setMenuOpen((prev) => !prev);
                  setStyleOpen(false);
                }}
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

              <div className="pt-2 mt-2 border-t border-[var(--color-border)] space-y-2">
                <RouteLink
                  to="/contatti"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-center gap-2 px-4 min-h-[44px] text-sm font-semibold rounded-lg"
                  style={{
                    backgroundColor: 'var(--color-text)',
                    color: 'var(--color-bg)',
                  }}
                >
                  <span>{language === 'it' ? 'Contattami' : 'Contact'}</span>
                </RouteLink>

                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-center gap-2 px-4 min-h-[44px] text-sm font-medium rounded-lg border"
                  style={{ borderColor: 'var(--color-border)' }}
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </nav>
          </>
        )}
      </header>
    </>
  );
};
