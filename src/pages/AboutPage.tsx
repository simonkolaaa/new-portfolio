import React, { useRef } from 'react';
import { ArrowRight, ArrowUpRight, Users } from 'lucide-react';
import { SITE_DATA } from '../data/site-data';
import { useExperience } from '../context/ExperienceContext';
import { useGsapScroll } from '../hooks/useGsapScroll';
import { RouteLink } from '../context/RouterContext';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { PageShell } from '../components/ui/PageShell';
import { InteractiveCard } from '../components/ui/InteractiveCard';
import { TechIcon } from '../components/ui/TechIcon';

export const AboutPage: React.FC = () => {
  const { preset, language, prefersReducedMotion } = useExperience();
  const timelineRef = useRef<HTMLElement>(null);
  useGsapScroll(timelineRef, prefersReducedMotion);

  return (
    <PageShell className="space-y-16 md:space-y-20">
      <div>
        <Breadcrumb
          items={[
            { label: 'Home', to: '/' },
            { label: language === 'it' ? 'Chi sono' : 'About' },
          ]}
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-5">
            <div
              className="overflow-hidden border aspect-square max-w-[360px] shadow-xl"
              style={{
                borderColor: 'var(--color-border)',
                backgroundColor: 'var(--color-surface)',
                borderRadius: preset.typography.borderRadius,
              }}
            >
              <img
                src={SITE_DATA.identity.avatar}
                alt={SITE_DATA.identity.fullName}
                width={480}
                height={480}
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          <div className="md:col-span-7 space-y-6">
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)]">
                {language === 'it' ? 'Profilo' : 'Profile'}
              </p>
              <h1 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight">
                {SITE_DATA.about.heading[language]}
              </h1>
            </div>

            <p className="text-base text-[var(--color-muted)] leading-relaxed">
              {SITE_DATA.about.message[language]}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
              {SITE_DATA.about.facts.map((fact) => (
                <InteractiveCard
                  key={fact.label.it}
                  className="p-4"
                  style={{ borderRadius: preset.typography.borderRadius }}
                >
                  <div className="font-mono text-[11px] text-[var(--color-muted)] mb-1">
                    {fact.label[language]}
                  </div>
                  <div className="text-sm font-medium">{fact.value[language]}</div>
                </InteractiveCard>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={SITE_DATA.identity.roadmapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 min-h-[44px] border text-sm font-medium hover:border-[var(--color-accent)] transition-colors"
                style={{
                  borderColor: 'var(--color-border)',
                  backgroundColor: 'var(--color-surface)',
                  borderRadius: preset.typography.borderRadius,
                }}
              >
                <span>SimonKola Roadmaps</span>
                <ArrowUpRight className="w-4 h-4 text-[var(--color-accent)]" />
              </a>
              <RouteLink
                to="/progetti"
                className="inline-flex items-center gap-2 px-4 min-h-[44px] text-sm font-medium"
                style={{
                  backgroundColor: 'var(--color-accent)',
                  color: 'var(--color-on-accent)',
                  borderRadius: preset.typography.borderRadius,
                }}
              >
                <span>{language === 'it' ? 'Esplora i progetti' : 'Explore projects'}</span>
                <ArrowRight className="w-4 h-4" />
              </RouteLink>
            </div>
          </div>
        </div>
      </div>

      {/* Vertical Editorial Timeline (federicodiluca.com inspired) */}
      <section ref={timelineRef} className="space-y-8 pt-8 border-t border-[var(--color-border)]">
        <div data-reveal className="space-y-1.5">
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)]">
            Timeline
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight">
            {SITE_DATA.experiences.heading[language]}
          </h2>
        </div>

        <ol className="relative space-y-6 pl-6 md:pl-8 border-l border-[var(--color-border)]">
          {SITE_DATA.experiences.items.map((item) => (
            <li key={item.id} data-reveal className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[31px] md:-left-[39px] top-6 w-3 h-3 rounded-full border-2"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-accent)',
                }}
              />
              <InteractiveCard
                className="p-6 space-y-4"
                style={{ borderRadius: preset.typography.borderRadius }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-bold tracking-tight">
                    {item.role[language]}
                  </h3>
                  <span className="font-mono text-xs text-[var(--color-accent)]">
                    {item.date[language]}
                  </span>
                </div>
                <p className="text-sm text-[var(--color-muted)] leading-relaxed">
                  {item.description[language]}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {item.tools.map((tool) => (
                    <span
                      key={tool.name}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[11px] border"
                      style={{
                        borderColor: 'var(--color-border)',
                        backgroundColor: 'var(--color-panel-subtle)',
                        borderRadius: '6px',
                      }}
                    >
                      {tool.iconKey && <TechIcon iconKey={tool.iconKey} className="w-3.5 h-3.5" />}
                      <span>{tool.name}</span>
                    </span>
                  ))}
                </div>
              </InteractiveCard>
            </li>
          ))}
        </ol>

        {/* Progetti in Team */}
        <InteractiveCard
          data-reveal
          tilt={false}
          className="p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-6"
          style={{ borderRadius: preset.typography.borderRadius }}
        >
          <div
            className="w-12 h-12 flex items-center justify-center border rounded-xl shrink-0"
            style={{
              borderColor: 'var(--color-border)',
              backgroundColor: 'var(--color-panel-subtle)',
            }}
          >
            <Users className="w-5 h-5 text-[var(--color-accent)]" />
          </div>
          <div className="space-y-1.5">
            <h3 className="font-display text-lg font-bold tracking-tight">
              {SITE_DATA.teamwork.heading[language]}
            </h3>
            <p className="text-sm text-[var(--color-muted)] leading-relaxed max-w-3xl">
              {SITE_DATA.teamwork.message[language]}
            </p>
          </div>
        </InteractiveCard>
      </section>
    </PageShell>
  );
};
