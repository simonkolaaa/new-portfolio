import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { SITE_DATA } from '../data/site-data';
import { useExperience } from '../context/ExperienceContext';
import { RouteLink } from '../context/RouterContext';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { PageShell } from '../components/ui/PageShell';
import { InteractiveCard } from '../components/ui/InteractiveCard';
import { TechIcon } from '../components/ui/TechIcon';

export const ProjectDetailPage: React.FC<{ projectId: string }> = ({ projectId }) => {
  const { preset, language, triggerWavePulse } = useExperience();
  const [stageIdx, setStageIdx] = useState(0);

  const works = SITE_DATA.selectedWorks;
  const idx = works.findIndex((w) => w.id === projectId);
  const work = works[idx];

  if (!work) return null;

  const prevWork = works[(idx - 1 + works.length) % works.length];
  const nextWork = works[(idx + 1) % works.length];
  const activeStage = work.interactiveStages[stageIdx];

  return (
    <PageShell className="space-y-12">
      <div>
        <Breadcrumb
          items={[
            { label: 'Home', to: '/' },
            { label: language === 'it' ? 'Progetti' : 'Projects', to: '/progetti' },
            { label: work.title },
          ]}
        />

        <div className="space-y-4 max-w-3xl">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--color-accent)]">
            <span>{work.index}</span>
            <span>{work.category[language]}</span>
            <span className="text-[var(--color-muted)]">· {work.year}</span>
          </div>

          <h1 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight">
            {work.title}
          </h1>

          <p className="text-lg md:text-xl text-[var(--color-accent-secondary)] font-medium">
            {work.subtitle[language]}
          </p>

          <p className="text-base text-[var(--color-muted)] leading-relaxed">
            {work.description[language]}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={work.link}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 min-h-[44px] text-sm font-medium inline-flex items-center gap-2 transition-opacity hover:opacity-90"
              style={{
                backgroundColor: 'var(--color-accent)',
                color: 'var(--color-on-accent)',
                borderRadius: preset.typography.borderRadius,
              }}
            >
              <span>{language === 'it' ? 'Apri su GitHub / Web' : 'Open project'}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <RouteLink
              to="/progetti"
              className="px-4 min-h-[44px] text-sm font-medium border inline-flex items-center gap-2 hover:border-[var(--color-accent)] transition-colors"
              style={{
                borderColor: 'var(--color-border)',
                backgroundColor: 'var(--color-surface)',
                borderRadius: preset.typography.borderRadius,
              }}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{language === 'it' ? 'Tutti i progetti' : 'All projects'}</span>
            </RouteLink>
          </div>
        </div>
      </div>

      {/* Challenge vs Solution */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InteractiveCard
          className="p-6 space-y-3"
          style={{ borderRadius: preset.typography.borderRadius }}
        >
          <div className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)]">
            {language === 'it' ? 'La sfida' : 'The Challenge'}
          </div>
          <p className="text-sm md:text-base text-[var(--color-muted)] leading-relaxed">
            {work.challenge[language]}
          </p>
        </InteractiveCard>

        <InteractiveCard
          className="p-6 space-y-3"
          style={{ borderRadius: preset.typography.borderRadius }}
        >
          <div className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)]">
            {language === 'it' ? 'Approccio & Soluzione' : 'Approach & Solution'}
          </div>
          <p className="text-sm md:text-base text-[var(--color-muted)] leading-relaxed">
            {work.solution[language]}
          </p>
        </InteractiveCard>
      </section>

      {/* Interactive 3-Stage Architecture Walkthrough */}
      <InteractiveCard
        tilt={false}
        className="p-6 md:p-8 space-y-6"
        style={{ borderRadius: preset.typography.borderRadius }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="font-display text-xl font-bold tracking-tight">
            {language === 'it' ? 'Flusso architetturale' : 'Architecture flow'}
          </h2>
          <div className="flex flex-wrap gap-2 font-mono">
            {work.interactiveStages.map((s, sIdx) => {
              const selected = sIdx === stageIdx;
              return (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => {
                    setStageIdx(sIdx);
                    triggerWavePulse(0.75);
                  }}
                  className="px-3.5 min-h-[40px] text-xs font-medium border rounded-md transition-colors"
                  style={{
                    borderColor: selected ? 'var(--color-accent)' : 'var(--color-border)',
                    backgroundColor: selected ? 'var(--color-accent)' : 'var(--color-panel-subtle)',
                    color: selected ? 'var(--color-on-accent)' : 'var(--color-muted)',
                  }}
                >
                  {s.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className="p-5 border rounded-xl space-y-1.5"
          style={{
            borderColor: 'var(--color-border)',
            backgroundColor: 'var(--color-panel-subtle)',
          }}
        >
          <div className="font-display text-base font-semibold">
            {activeStage.title[language]}
          </div>
          <p className="text-sm text-[var(--color-muted)] leading-relaxed">
            {activeStage.detail[language]}
          </p>
        </div>
      </InteractiveCard>

      {/* Deliverables + Stack */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InteractiveCard
          className="p-6 space-y-4"
          style={{ borderRadius: preset.typography.borderRadius }}
        >
          <h2 className="font-display text-lg font-bold tracking-tight">
            {language === 'it' ? 'Elementi chiave' : 'Key deliverables'}
          </h2>
          <ul className="space-y-2.5 text-sm text-[var(--color-muted)]">
            {work.deliverables[language].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="w-4 h-4 mt-0.5 text-[var(--color-accent)] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </InteractiveCard>

        <InteractiveCard
          className="p-6 space-y-4"
          style={{ borderRadius: preset.typography.borderRadius }}
        >
          <h2 className="font-display text-lg font-bold tracking-tight">
            {language === 'it' ? 'Stack utilizzato' : 'Technology stack'}
          </h2>
          <div className="flex flex-wrap gap-2">
            {work.stack.map((tech) => (
              <span
                key={tech.name}
                className="inline-flex items-center gap-2 px-3 py-2 border rounded-lg font-mono text-xs"
                style={{
                  borderColor: 'var(--color-border)',
                  backgroundColor: 'var(--color-panel-subtle)',
                }}
              >
                {tech.iconKey && <TechIcon iconKey={tech.iconKey} className="w-4 h-4" />}
                <span>{tech.name}</span>
              </span>
            ))}
          </div>
        </InteractiveCard>
      </section>

      {/* Prev / Next Navigation */}
      <nav
        aria-label={language === 'it' ? 'Navigazione progetti' : 'Project navigation'}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-[var(--color-border)]"
      >
        <RouteLink to={`/progetti/${prevWork.id}`} className="block group">
          <InteractiveCard
            className="p-5 space-y-1 group-hover:border-[var(--color-accent)]"
            style={{ borderRadius: preset.typography.borderRadius }}
          >
            <div className="font-mono text-[11px] text-[var(--color-muted)] inline-flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{language === 'it' ? 'Precedente' : 'Previous'}</span>
            </div>
            <div className="font-display text-base font-bold group-hover:text-[var(--color-accent)] transition-colors">
              {prevWork.title}
            </div>
          </InteractiveCard>
        </RouteLink>

        <RouteLink to={`/progetti/${nextWork.id}`} className="block group sm:text-right">
          <InteractiveCard
            className="p-5 space-y-1 group-hover:border-[var(--color-accent)]"
            style={{ borderRadius: preset.typography.borderRadius }}
          >
            <div className="font-mono text-[11px] text-[var(--color-muted)] inline-flex items-center gap-1 sm:justify-end">
              <span>{language === 'it' ? 'Successivo' : 'Next'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
            <div className="font-display text-base font-bold group-hover:text-[var(--color-accent)] transition-colors">
              {nextWork.title}
            </div>
          </InteractiveCard>
        </RouteLink>
      </nav>
    </PageShell>
  );
};
