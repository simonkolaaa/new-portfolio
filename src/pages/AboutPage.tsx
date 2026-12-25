import React, { useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Compass, Users, Wrench } from 'lucide-react';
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
  const workflowRef = useRef<HTMLElement>(null);
  const [hoveredTool, setHoveredTool] = useState<string | null>(null);
  useGsapScroll(workflowRef, prefersReducedMotion);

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
          {/* Tighter shoulders-up crop + subtle cool/desaturated grading for cohesive dark-theme integration */}
          <div className="md:col-span-5">
            <div
              className="overflow-hidden border aspect-square max-w-[360px] mx-auto md:mx-0 shadow-xl relative"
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
                className="w-full h-full object-cover object-[50%_18%] scale-[1.48] saturate-[0.88] contrast-[1.04]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(to top, rgba(9, 10, 15, 0.35) 0%, transparent 45%)',
                }}
              />
            </div>
          </div>

          <div className="md:col-span-7 space-y-6">
            <div className="space-y-2">
              <p className="font-sans text-xs font-semibold uppercase tracking-widest text-[var(--color-accent)]">
                {language === 'it' ? 'Profilo' : 'Profile'}
              </p>
              <h1 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight">
                {language === 'it' ? (
                  <>
                    Chi{' '}
                    <span className="font-serif italic font-normal text-[1.12em]">Sono</span>
                  </>
                ) : (
                  <>
                    About{' '}
                    <span className="font-serif italic font-normal text-[1.12em]">Me</span>
                  </>
                )}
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
                  <div className="font-sans text-xs font-medium text-[var(--color-muted)] mb-1">
                    {fact.label[language]}
                  </div>
                  <div className="text-sm font-semibold text-[var(--color-text)]">
                    {fact.value[language]}
                  </div>
                </InteractiveCard>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <RouteLink
                to="/progetti"
                className="inline-flex items-center gap-2 px-5 min-h-[44px] text-sm font-semibold transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: 'var(--color-accent)',
                  color: 'var(--color-on-accent)',
                  borderRadius: preset.typography.borderRadius,
                }}
              >
                <span>{language === 'it' ? 'Esplora i progetti' : 'Explore projects'}</span>
                <ArrowRight className="w-4 h-4" />
              </RouteLink>
              <RouteLink
                to="/competenze"
                className="inline-flex items-center gap-2 px-5 min-h-[44px] border text-sm font-medium hover:border-[var(--color-accent)] transition-colors"
                style={{
                  borderColor: 'var(--color-border)',
                  backgroundColor: 'var(--color-surface)',
                  borderRadius: preset.typography.borderRadius,
                }}
              >
                <span>{language === 'it' ? 'Vedi competenze' : 'View skills'}</span>
              </RouteLink>
            </div>
          </div>
        </div>
      </div>

      {/* 2-Column Bento: Workflow & Approccio (replaces forced timeline for IDE/tools) */}
      <section ref={workflowRef} className="space-y-8 pt-8 border-t border-[var(--color-border)]">
        <div data-reveal className="space-y-1.5">
          <p className="font-sans text-xs font-semibold uppercase tracking-widest text-[var(--color-accent)]">
            {language === 'it' ? 'Metodo operativo' : 'Working style'}
          </p>
          <h2 className="font-display text-2xl md:text-4xl font-bold tracking-tight">
            {language === 'it' ? (
              <>
                Workflow &amp;{' '}
                <span className="font-serif italic font-normal text-[1.12em]">Approccio</span>
              </>
            ) : (
              <>
                Workflow &amp;{' '}
                <span className="font-serif italic font-normal text-[1.12em]">Approach</span>
              </>
            )}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Environment & Tools Bento */}
          <InteractiveCard
            data-reveal
            tilt={false}
            className="lg:col-span-7 p-6 md:p-7 space-y-6"
            style={{ borderRadius: preset.typography.borderRadius }}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 flex items-center justify-center border rounded-xl shrink-0"
                style={{
                  borderColor: 'var(--color-border)',
                  backgroundColor: 'var(--color-panel-subtle)',
                }}
              >
                <Wrench className="w-4 h-4 text-[var(--color-accent)]" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold tracking-tight">
                  {language === 'it' ? 'Ambiente & Strumenti' : 'Environment & Tooling'}
                </h3>
                <p className="text-xs text-[var(--color-muted)]">
                  {language === 'it'
                    ? 'Stack quotidiano, editor e infrastruttura di sviluppo'
                    : 'Daily stack, editors, and development infrastructure'}
                </p>
              </div>
            </div>

            <div className="space-y-5">
              {SITE_DATA.experiences.items.map((group) => (
                <div
                  key={group.id}
                  className="pt-4 first:pt-0 border-t first:border-t-0 border-[var(--color-border)] space-y-2.5"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="text-sm font-semibold text-[var(--color-text)]">
                      {group.role[language]}
                    </h4>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--color-muted)] leading-relaxed">
                    {group.description[language]}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {group.tools.map((tool) => {
                      const isHovered = hoveredTool === tool.name;
                      return (
                        <span
                          key={tool.name}
                          onMouseEnter={() => setHoveredTool(tool.name)}
                          onMouseLeave={() => setHoveredTool(null)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 font-sans text-xs font-medium border rounded-md transition-colors cursor-default"
                          style={{
                            borderColor: isHovered ? 'var(--color-accent)' : 'var(--color-border)',
                            backgroundColor: 'var(--color-panel-subtle)',
                            color: isHovered ? 'var(--color-text)' : 'var(--color-muted)',
                          }}
                        >
                          {tool.iconKey && (
                            <TechIcon
                              iconKey={tool.iconKey}
                              colored={isHovered}
                              className="w-3.5 h-3.5 transition-colors"
                            />
                          )}
                          <span>{tool.name}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </InteractiveCard>

          {/* Right Column: Collaboration & Dedicated SimonKola Roadmaps Card */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <InteractiveCard
              data-reveal
              tilt={false}
              className="p-6 md:p-7 space-y-4 flex-1"
              style={{ borderRadius: preset.typography.borderRadius }}
            >
              <div
                className="w-10 h-10 flex items-center justify-center border rounded-xl shrink-0"
                style={{
                  borderColor: 'var(--color-border)',
                  backgroundColor: 'var(--color-panel-subtle)',
                }}
              >
                <Users className="w-4 h-4 text-[var(--color-accent)]" />
              </div>
              <div className="space-y-2">
                <h3 className="font-display text-xl font-bold tracking-tight">
                  {language === 'it' ? 'Metodo & Collaborazione' : 'Method & Teamwork'}
                </h3>
                <p className="text-sm text-[var(--color-muted)] leading-relaxed">
                  {SITE_DATA.teamwork.message[language]}
                </p>
              </div>
            </InteractiveCard>

            <a
              href={SITE_DATA.identity.roadmapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block group"
            >
              <InteractiveCard
                data-reveal
                className="p-6 md:p-7 space-y-4 group-hover:border-[var(--color-accent)]"
                style={{ borderRadius: preset.typography.borderRadius }}
              >
                <div className="flex items-center justify-between">
                  <div
                    className="w-10 h-10 flex items-center justify-center border rounded-xl shrink-0"
                    style={{
                      borderColor: 'var(--color-border)',
                      backgroundColor: 'var(--color-panel-subtle)',
                    }}
                  >
                    <Compass className="w-4 h-4 text-[var(--color-accent)]" />
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[var(--color-accent)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-display text-lg font-bold tracking-tight group-hover:text-[var(--color-accent)] transition-colors">
                    SimonKola Roadmaps
                  </h3>
                  <p className="text-sm text-[var(--color-muted)] leading-relaxed">
                    {language === 'it'
                      ? 'Percorsi di studio e guide tecniche open-source pensate per orientarsi tra tecnologie e ruoli di sviluppo.'
                      : 'Open-source learning paths and technical guides to navigate developer roles and modern stacks.'}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-text)]">
                  <span>{language === 'it' ? 'Apri risorsa' : 'Open resource'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                </span>
              </InteractiveCard>
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
};
