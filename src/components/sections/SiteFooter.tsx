import React from 'react';
import { Github, Instagram, Mail, ArrowUpRight } from 'lucide-react';
import {
  assetUrl,
  CONTACT_EMAIL,
  GITHUB_URL,
  INSTAGRAM_URL,
  OWNER_NAME,
  ROADMAP_URL,
} from '../../consts';
import { useExperience } from '../../context/ExperienceContext';
import { RouteLink } from '../../context/RouterContext';

export const SiteFooter: React.FC = () => {
  const { language, nameFontSwapping } = useExperience();

  return (
    <footer className="relative max-w-6xl mx-auto px-4 md:px-10 pt-10 pb-24 border-t border-[var(--color-border)]">
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 text-xs text-[var(--color-muted)]">
        <div className="space-y-2 max-w-sm">
          <RouteLink
            to="/"
            className="font-display text-sm font-bold text-[var(--color-text)] inline-flex items-center gap-2"
          >
            <span
              className="w-2 h-2 rounded-full transition-transform duration-200 ease-out"
              style={{
                backgroundColor: 'var(--color-accent)',
                transform: nameFontSwapping ? 'scale(1.55)' : 'scale(1)',
                boxShadow: nameFontSwapping ? '0 0 0 4px var(--color-glow)' : '0 0 0 0 transparent',
              }}
              aria-hidden="true"
            />
            <span>{OWNER_NAME}</span>
          </RouteLink>
          <p className="leading-relaxed">
            {language === 'it'
              ? 'Creative Full-Stack Developer, AI Architect & Digital Designer · Italia.'
              : 'Creative Full-Stack Developer, AI Architect & Digital Designer · Italy.'}
          </p>
        </div>

        <nav
          aria-label={language === 'it' ? 'Link footer' : 'Footer navigation'}
          className="flex flex-wrap gap-x-6 gap-y-2 font-medium"
        >
          <RouteLink to="/" className="hover:text-[var(--color-text)] transition-colors">
            Home
          </RouteLink>
          <RouteLink to="/chi-sono" className="hover:text-[var(--color-text)] transition-colors">
            {language === 'it' ? 'Chi sono' : 'About'}
          </RouteLink>
          <RouteLink to="/progetti" className="hover:text-[var(--color-text)] transition-colors">
            {language === 'it' ? 'Progetti' : 'Projects'}
          </RouteLink>
          <RouteLink to="/competenze" className="hover:text-[var(--color-text)] transition-colors">
            {language === 'it' ? 'Competenze' : 'Skills'}
          </RouteLink>
          <RouteLink to="/contatti" className="hover:text-[var(--color-text)] transition-colors">
            {language === 'it' ? 'Contatti' : 'Contact'}
          </RouteLink>
          <a
            href={ROADMAP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[var(--color-text)] transition-colors"
          >
            <span>Roadmaps</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2.5 border rounded-lg hover:border-[var(--color-accent)] hover:text-[var(--color-text)] transition-colors"
            style={{ borderColor: 'var(--color-border)', backgroundColor: 'var(--color-surface)' }}
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="p-2.5 border rounded-lg hover:border-[var(--color-accent)] hover:text-[var(--color-text)] transition-colors"
            style={{ borderColor: 'var(--color-border)', backgroundColor: 'var(--color-surface)' }}
          >
            <Instagram className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            aria-label="Email"
            className="p-2.5 border rounded-lg hover:border-[var(--color-accent)] hover:text-[var(--color-text)] transition-colors"
            style={{ borderColor: 'var(--color-border)', backgroundColor: 'var(--color-surface)' }}
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-[var(--color-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-[11px] text-[var(--color-muted)]">
        <div>
          © {new Date().getFullYear()} {OWNER_NAME}
        </div>
        <div className="flex flex-wrap items-center gap-5">
          <a
            href={assetUrl('/privacy-policy.html')}
            className="hover:text-[var(--color-text)] underline underline-offset-4"
          >
            Privacy Policy
          </a>
          <a
            href={assetUrl('/cookie-policy.html')}
            className="hover:text-[var(--color-text)] underline underline-offset-4"
          >
            Cookie Policy
          </a>
        </div>
      </div>
    </footer>
  );
};
