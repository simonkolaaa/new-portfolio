import React, { useEffect, useState } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { SITE_DATA, TechIconKey } from '../data/site-data';
import { useExperience } from '../context/ExperienceContext';
import { RouteLink } from '../context/RouterContext';
import { HeroMicroDemo } from '../components/ui/HeroMicroDemo';
import { CaseStudyVisual } from '../components/ui/CaseStudyVisual';
import { InteractiveCard } from '../components/ui/InteractiveCard';
import { MagneticButton } from '../components/ui/MagneticButton';
import { TechIcon } from '../components/ui/TechIcon';
import { DynamicName } from '../components/ui/DynamicName';
import { PageShell } from '../components/ui/PageShell';

const STACK_GROUPS: readonly {
  label: { it: string; en: string };
  items: { name: string; iconKey: TechIconKey }[];
}[] = [
  {
    label: { it: 'Core', en: 'Core' },
    items: [
      { name: 'Python', iconKey: 'python' },
      { name: 'Flask', iconKey: 'flask' },
      { name: 'SQL', iconKey: 'sql' },
    ],
  },
  {
    label: { it: 'Frontend & 3D', en: 'Frontend & 3D' },
    items: [
      { name: 'React', iconKey: 'react' },
      { name: 'TypeScript', iconKey: 'typescript' },
      { name: 'Tailwind', iconKey: 'tailwind' },
    ],
  },
  {
    label: { it: 'Systems & Tooling', en: 'Systems & Tooling' },
    items: [
      { name: 'Rust', iconKey: 'rust' },
      { name: 'Go', iconKey: 'go' },
      { name: 'Git', iconKey: 'git' },
    ],
  },
];

export const HomePage: React.FC = () => {
  const { preset, language, prefersReducedMotion } = useExperience();
  const [taglineIndex, setTaglineIndex] = useState(0);
  const taglines = SITE_DATA.hero.taglines[language];

  useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = window.setInterval(() => {
      setTaglineIndex((prev) => (prev + 1) % taglines.length);
    }, 3600);
    return () => window.clearInterval(interval);
  }, [taglines.length, prefersReducedMotion]);

  return (
    <PageShell className="space-y-20 md:space-y-28">
      {/* Executive Hero — balanced cleanly within the first desktop fold */}
      <section className="lg:min-h-[clamp(560px,calc(100svh-172px),740px)] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center py-2">
        <div className="lg:col-span-7 space-y-6 min-w-0">
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 border font-sans text-xs font-medium text-[var(--color-muted)]"
            style={{
              borderColor: 'var(--color-border)',
              backgroundColor: 'var(--color-surface)',
              borderRadius: '9999px',
            }}
          >
            <span
              className="w-2 h-2 rounded-full shrink-0 animate-pulse"
              style={{ backgroundColor: 'var(--color-accent)' }}
            />
            <span>{SITE_DATA.identity.status[language]}</span>
          </div>

          <div className="space-y-3">
            <DynamicName text={SITE_DATA.identity.fullName} />
            <p className="text-lg sm:text-xl md:text-2xl font-medium text-[var(--color-accent-secondary)] leading-snug max-w-xl">
              {SITE_DATA.identity.role[language]}
            </p>
          </div>

          <p className="text-sm sm:text-base text-[var(--color-muted)] leading-relaxed max-w-xl">
            {SITE_DATA.hero.summary[language]}
          </p>

          <div className="border-l-2 border-[var(--color-accent)] pl-3.5 py-0.5 min-h-[1.85rem] flex items-center">
            <p
              key={taglineIndex}
              className="tagline-animate font-mono font-medium tracking-tight text-sm sm:text-base md:text-[1.08rem] text-[var(--color-accent)] leading-snug"
            >
              {taglines[taglineIndex]}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <MagneticButton>
              <RouteLink
                to="/progetti"
                className="px-5 min-h-[46px] text-sm font-semibold inline-flex items-center gap-2 transition-opacity hover:opacity-90 shadow-lg"
                style={{
                  backgroundColor: 'var(--color-accent)',
                  color: 'var(--color-on-accent)',
                  borderRadius: preset.typography.borderRadius,
                  boxShadow: '0 10px 28px -10px var(--color-glow)',
                }}
              >
                <span>{language === 'it' ? 'Esplora i progetti' : 'Explore projects'}</span>
                <ArrowRight className="w-4 h-4" />
              </RouteLink>
            </MagneticButton>

            <MagneticButton strength={0.16}>
              <RouteLink
                to="/contatti"
                className="px-5 min-h-[46px] text-sm font-medium border inline-flex items-center gap-2 hover:border-[var(--color-accent)] transition-colors backdrop-blur-sm"
                style={{
                  borderColor: 'var(--color-border)',
                  backgroundColor: 'var(--color-surface)',
                  borderRadius: preset.typography.borderRadius,
                }}
              >
                <Mail className="w-4 h-4" />
                <span>{language === 'it' ? 'Contattami' : 'Get in touch'}</span>
              </RouteLink>
            </MagneticButton>
          </div>
        </div>

        <div className="lg:col-span-5 min-w-0">
          <HeroMicroDemo />
        </div>
      </section>

      {/* Case Study Editorial Cards with 16:10 Visual Previews */}
      <section className="space-y-7">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="font-sans text-xs font-semibold uppercase tracking-widest text-[var(--color-accent)]">
              {language === 'it' ? 'Progetti in evidenza' : 'Featured work'}
            </p>
            <h2 className="font-display text-2xl md:text-4xl font-bold tracking-tight">
              {language === 'it' ? (
                <>
                  Case Study{' '}
                  <span className="font-serif italic font-normal text-[1.12em]">
                    selezionati
                  </span>
                </>
              ) : (
                <>
                  Selected{' '}
                  <span className="font-serif italic font-normal text-[1.12em]">
                    Case Studies
                  </span>
                </>
              )}
            </h2>
          </div>
          <RouteLink
            to="/progetti"
            className="text-sm font-medium text-[var(--color-muted)] hover:text-[var(--color-text)] inline-flex items-center gap-1.5 transition-colors"
          >
            <span>{language === 'it' ? 'Vedi tutti i progetti' : 'All projects'}</span>
            <ArrowRight className="w-4 h-4 text-[var(--color-accent)]" />
          </RouteLink>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SITE_DATA.selectedWorks.map((work) => (
            <RouteLink key={work.id} to={`/progetti/${work.id}`} className="block group h-full">
              <InteractiveCard
                className="h-full flex flex-col justify-between group-hover:border-[var(--color-accent)]"
                style={{ borderRadius: preset.typography.borderRadius }}
              >
                <div>
                  <CaseStudyVisual workId={work.id} />

                  <div className="p-5 sm:p-6 space-y-2.5">
                    <div className="font-mono text-[11px] text-[var(--color-accent)]">
                      {work.index} · {work.year}
                    </div>
                    <h3 className="font-display text-lg font-bold tracking-tight leading-snug line-clamp-1 group-hover:text-[var(--color-accent)] transition-colors">
                      {work.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--color-muted)] leading-relaxed line-clamp-2">
                      {work.subtitle[language]}
                    </p>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-[var(--color-border)] flex items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                    {work.stack.slice(0, 3).map((t) => (
                      <span
                        key={t.name}
                        className="px-2 py-0.5 rounded-md border font-sans text-[11px] font-medium text-[var(--color-muted)]"
                        style={{
                          borderColor: 'var(--color-border)',
                          backgroundColor: 'var(--color-panel-subtle)',
                        }}
                      >
                        {t.name}
                      </span>
                    ))}
                  </div>
                  <span className="font-sans text-xs font-semibold text-[var(--color-text)] inline-flex items-center gap-1 shrink-0">
                    {language === 'it' ? 'Apri' : 'Open'}
                    <ArrowRight className="w-3.5 h-3.5 text-[var(--color-accent)] transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </InteractiveCard>
            </RouteLink>
          ))}
        </div>
      </section>

      {/* Compact Overview Bento: About + Grouped Core Stack */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <RouteLink to="/chi-sono" className="lg:col-span-5 block group">
          <InteractiveCard
            className="p-6 h-full flex flex-col justify-between gap-6 group-hover:border-[var(--color-accent)]"
            style={{ borderRadius: preset.typography.borderRadius }}
          >
            <div className="flex items-center gap-4">
              <div
                className="w-16 h-16 rounded-xl overflow-hidden border shrink-0"
                style={{ borderColor: 'var(--color-border)' }}
              >
                <img
                  src={SITE_DATA.identity.avatar}
                  alt={SITE_DATA.identity.fullName}
                  width={64}
                  height={64}
                  loading="lazy"
                  className="w-full h-full object-cover object-[50%_18%] scale-[1.45] saturate-[0.9]"
                />
              </div>
              <div>
                <div className="font-sans text-xs font-medium text-[var(--color-accent)]">
                  {language === 'it' ? 'Profilo' : 'Profile'}
                </div>
                <h2 className="font-display text-xl font-bold tracking-tight">
                  {language === 'it' ? 'Chi Sono & Approccio' : 'About & Approach'}
                </h2>
              </div>
            </div>
            <p className="text-sm text-[var(--color-muted)] leading-relaxed line-clamp-3">
              {SITE_DATA.about.message[language]}
            </p>
            <span className="text-sm font-medium inline-flex items-center gap-1.5 text-[var(--color-text)]">
              <span>{language === 'it' ? 'Scopri il profilo' : 'Read full profile'}</span>
              <ArrowRight className="w-4 h-4 text-[var(--color-accent)] transition-transform group-hover:translate-x-0.5" />
            </span>
          </InteractiveCard>
        </RouteLink>

        <RouteLink to="/competenze" className="lg:col-span-7 block group">
          <InteractiveCard
            className="p-6 h-full flex flex-col justify-between gap-5 group-hover:border-[var(--color-accent)]"
            style={{ borderRadius: preset.typography.borderRadius }}
          >
            <div>
              <div className="font-sans text-xs font-medium text-[var(--color-accent)]">
                Core Stack
              </div>
              <h2 className="font-display text-xl font-bold tracking-tight">
                {language === 'it' ? 'Tecnologie & Soft Skills' : 'Technologies & Soft Skills'}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {STACK_GROUPS.map((grp) => (
                <div key={grp.label.en} className="space-y-2">
                  <div className="font-sans text-[11px] font-semibold text-[var(--color-muted)] uppercase tracking-wider">
                    {grp.label[language]}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {grp.items.map((item) => (
                      <span
                        key={item.name}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium text-[var(--color-text)]"
                        style={{
                          borderColor: 'var(--color-border)',
                          backgroundColor: 'var(--color-panel-subtle)',
                        }}
                      >
                        <TechIcon iconKey={item.iconKey} colored={false} className="w-3.5 h-3.5 text-[var(--color-muted)] group-hover:text-[var(--color-accent)] transition-colors" />
                        <span>{item.name}</span>
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <span className="text-sm font-medium inline-flex items-center gap-1.5 text-[var(--color-text)]">
              <span>
                {language === 'it'
                  ? 'Esplora stack tecnico e competenze trasversali'
                  : 'Explore technical stack and soft skills'}
              </span>
              <ArrowRight className="w-4 h-4 text-[var(--color-accent)] transition-transform group-hover:translate-x-0.5" />
            </span>
          </InteractiveCard>
        </RouteLink>
      </section>

      {/* Final CTA Strip */}
      <InteractiveCard
        tilt={false}
        className="p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6"
        style={{ borderRadius: preset.typography.borderRadius }}
      >
        <div className="space-y-2 max-w-xl">
          <h2 className="font-display text-2xl md:text-4xl font-bold tracking-tight">
            {language === 'it' ? (
              <>
                Hai un progetto in{' '}
                <span className="font-serif italic font-normal text-[1.12em]">mente?</span>
              </>
            ) : (
              <>
                Have a project in{' '}
                <span className="font-serif italic font-normal text-[1.12em]">mind?</span>
              </>
            )}
          </h2>
          <p className="text-sm md:text-base text-[var(--color-muted)]">
            {language === 'it'
              ? 'Disponibile per collaborazioni software full-stack, sistemi AI e web design moderno.'
              : 'Available for full-stack software work, AI systems, and modern web design.'}
          </p>
        </div>
        <MagneticButton>
          <RouteLink
            to="/contatti"
            className="px-6 min-h-[46px] text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shadow-lg"
            style={{
              backgroundColor: 'var(--color-accent)',
              color: 'var(--color-on-accent)',
              borderRadius: preset.typography.borderRadius,
            }}
          >
            <span>{language === 'it' ? 'Vai ai contatti' : 'Go to contact'}</span>
            <ArrowRight className="w-4 h-4" />
          </RouteLink>
        </MagneticButton>
      </InteractiveCard>
    </PageShell>
  );
};
