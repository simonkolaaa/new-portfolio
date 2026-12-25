import React, { useState } from 'react';
import {
  Target,
  Users,
  Sun,
  Compass,
  Lightbulb,
  Heart,
  Layers,
  Palette,
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react';
import { GITHUB_URL, ROADMAP_URL, SITE_URL } from '../consts';
import { SITE_DATA, SoftSkillIconKey, TechnicalSkill } from '../data/site-data';
import { useExperience } from '../context/ExperienceContext';
import { RouteLink } from '../context/RouterContext';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { PageShell } from '../components/ui/PageShell';
import { InteractiveCard } from '../components/ui/InteractiveCard';
import { TechIcon } from '../components/ui/TechIcon';

type SkillsTab = 'technical' | 'soft';
type TechCategory = 'ALL' | TechnicalSkill['category'];

const SOFT_ICON_MAP: Record<SoftSkillIconKey, React.FC<{ className?: string }>> = {
  target: Target,
  users: Users,
  sun: Sun,
  compass: Compass,
  lightbulb: Lightbulb,
  heart: Heart,
  layers: Layers,
  palette: Palette,
};

interface ResolvedProjectLink {
  label: string;
  internalTo?: string;
  externalUrl?: string;
}

const EXTERNAL_PROJECT_URLS: Record<string, string> = {
  'portfolio-backend': `${GITHUB_URL}/portfolio-backend`,
  'checkfeed-bot': `${GITHUB_URL}/checkfeed-bot`,
  'developer-roadmap': ROADMAP_URL,
  Progetto_5M: 'https://github.com/SimonKolaa/Progetto_5M',
  'simonkolaaa.github.io': SITE_URL,
  'All GitHub Repositories': GITHUB_URL,
};

function resolveProjectLink(projectName: string): ResolvedProjectLink {
  const internalMatch = SITE_DATA.selectedWorks.find((w) => w.title === projectName);
  if (internalMatch) {
    return { label: projectName, internalTo: `/progetti/${internalMatch.id}` };
  }
  const external = EXTERNAL_PROJECT_URLS[projectName];
  if (external) {
    return { label: projectName, externalUrl: external };
  }
  return { label: projectName, externalUrl: GITHUB_URL };
}

export const SkillsPage: React.FC = () => {
  const { preset, language, triggerWavePulse } = useExperience();
  const [activeTab, setActiveTab] = useState<SkillsTab>('technical');
  const [category, setCategory] = useState<TechCategory>('ALL');
  const [selectedSkill, setSelectedSkill] = useState<TechnicalSkill>(
    SITE_DATA.skills.technical[0]
  );
  const [hoveredName, setHoveredName] = useState<string | null>(null);

  const categories: TechCategory[] = ['ALL', 'Backend', 'Frontend', 'Systems & Data', 'Tooling'];

  const visibleSkills =
    category === 'ALL'
      ? SITE_DATA.skills.technical
      : SITE_DATA.skills.technical.filter((s) => s.category === category);

  const levelLabel = (level: TechnicalSkill['level']) =>
    level === 'core'
      ? language === 'it'
        ? 'Core Stack'
        : 'Core Stack'
      : language === 'it'
        ? 'In esplorazione'
        : 'Exploring';

  return (
    <PageShell className="space-y-12">
      <div>
        <Breadcrumb
          items={[
            { label: 'Home', to: '/' },
            { label: language === 'it' ? 'Competenze' : 'Skills' },
          ]}
        />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="font-sans text-xs font-semibold uppercase tracking-widest text-[var(--color-accent)]">
              {language === 'it' ? 'Stack & Approccio' : 'Stack & Approach'}
            </p>
            <h1 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight">
              {language === 'it' ? (
                <>
                  Stack &amp;{' '}
                  <span className="font-serif italic font-normal text-[1.12em]">Competenze</span>
                </>
              ) : (
                <>
                  Stack &amp;{' '}
                  <span className="font-serif italic font-normal text-[1.12em]">Skills</span>
                </>
              )}
            </h1>
            <p className="text-sm md:text-base text-[var(--color-muted)] leading-relaxed">
              {language === 'it'
                ? 'Seleziona una tecnologia per vedere livello d’utilizzo e progetti reali collegati.'
                : 'Select any technology to inspect usage level and linked real projects.'}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={language === 'it' ? 'Categorie competenze' : 'Skill categories'}
            className="inline-flex p-1 border self-start md:self-auto"
            style={{
              borderColor: 'var(--color-border)',
              backgroundColor: 'var(--color-surface)',
              borderRadius: preset.typography.borderRadius,
            }}
          >
            <button
              role="tab"
              type="button"
              aria-selected={activeTab === 'technical'}
              onClick={() => setActiveTab('technical')}
              className="px-4 min-h-[40px] text-xs font-semibold rounded-md transition-colors"
              style={{
                backgroundColor:
                  activeTab === 'technical' ? 'var(--color-accent)' : 'transparent',
                color:
                  activeTab === 'technical' ? 'var(--color-on-accent)' : 'var(--color-muted)',
              }}
            >
              Technical Skills
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={activeTab === 'soft'}
              onClick={() => setActiveTab('soft')}
              className="px-4 min-h-[40px] text-xs font-semibold rounded-md transition-colors"
              style={{
                backgroundColor: activeTab === 'soft' ? 'var(--color-accent)' : 'transparent',
                color: activeTab === 'soft' ? 'var(--color-on-accent)' : 'var(--color-muted)',
              }}
            >
              Soft Skills
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'technical' ? (
        <div className="space-y-6">
          {/* Category Filter Chips (horizontal scroll friendly on narrow mobile) */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className="px-3.5 min-h-[38px] text-xs font-sans font-medium border rounded-lg transition-colors"
                  style={{
                    borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                    backgroundColor: active ? 'var(--color-panel-subtle)' : 'var(--color-surface)',
                    color: active ? 'var(--color-text)' : 'var(--color-muted)',
                  }}
                >
                  {cat === 'ALL' ? (language === 'it' ? 'Tutte' : 'All') : cat}
                </button>
              );
            })}
          </div>

          {/* Active Technology Detail Inspector */}
          <InteractiveCard
            tilt={false}
            className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center"
            style={{ borderRadius: preset.typography.borderRadius }}
          >
            <div className="lg:col-span-4 flex items-center gap-4 min-w-0">
              <div
                className="w-14 h-14 flex items-center justify-center border rounded-xl shrink-0"
                style={{
                  borderColor: 'var(--color-accent)',
                  backgroundColor: 'var(--color-panel-subtle)',
                }}
              >
                <TechIcon iconKey={selectedSkill.iconKey} colored className="w-8 h-8" />
              </div>
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-display text-xl font-bold">{selectedSkill.name}</span>
                  <span
                    className="px-2 py-0.5 rounded-full text-[10px] font-semibold border"
                    style={{
                      borderColor:
                        selectedSkill.level === 'core'
                          ? 'var(--color-accent)'
                          : 'var(--color-border)',
                      backgroundColor:
                        selectedSkill.level === 'core'
                          ? 'var(--color-glow)'
                          : 'var(--color-panel-subtle)',
                      color:
                        selectedSkill.level === 'core'
                          ? 'var(--color-text)'
                          : 'var(--color-muted)',
                    }}
                  >
                    {levelLabel(selectedSkill.level)}
                  </span>
                </div>
                <div className="font-sans text-xs text-[var(--color-muted)]">
                  {selectedSkill.tag}
                </div>
              </div>
            </div>

            <p className="lg:col-span-4 text-sm text-[var(--color-muted)] leading-relaxed">
              {selectedSkill.usageSummary[language]}
            </p>

            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-2">
              {selectedSkill.relatedProjects.map((proj) => {
                const resolved = resolveProjectLink(proj);
                if (resolved.internalTo) {
                  return (
                    <RouteLink
                      key={proj}
                      to={resolved.internalTo}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 font-sans text-xs font-medium border rounded-md text-[var(--color-text)] hover:border-[var(--color-accent)] transition-colors"
                      style={{
                        borderColor: 'var(--color-border)',
                        backgroundColor: 'var(--color-panel-subtle)',
                      }}
                    >
                      <span>{resolved.label}</span>
                      <ArrowRight className="w-3 h-3 text-[var(--color-accent)]" />
                    </RouteLink>
                  );
                }
                return (
                  <a
                    key={proj}
                    href={resolved.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 font-sans text-xs font-medium border rounded-md text-[var(--color-text)] hover:border-[var(--color-accent)] transition-colors"
                    style={{
                      borderColor: 'var(--color-border)',
                      backgroundColor: 'var(--color-panel-subtle)',
                    }}
                  >
                    <span>{resolved.label}</span>
                    <ArrowUpRight className="w-3 h-3 text-[var(--color-accent)]" />
                  </a>
                );
              })}
            </div>
          </InteractiveCard>

          {/* Unified Monochrome-to-Color Icon Cards Grid (Zero Percentages) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {visibleSkills.map((skill) => {
              const selected = selectedSkill.name === skill.name;
              const isIlluminated = selected || hoveredName === skill.name;
              return (
                <button
                  key={skill.name}
                  type="button"
                  onClick={() => {
                    setSelectedSkill(skill);
                    triggerWavePulse(0.6);
                  }}
                  onMouseEnter={() => {
                    setSelectedSkill(skill);
                    setHoveredName(skill.name);
                  }}
                  onMouseLeave={() => setHoveredName(null)}
                  className="group text-left focus:outline-none"
                >
                  <InteractiveCard
                    className="p-5 h-full flex flex-col items-start justify-between gap-4"
                    style={{
                      borderColor: selected ? 'var(--color-accent)' : 'var(--color-border)',
                      backgroundColor: selected
                        ? 'var(--color-surface-elevated)'
                        : 'var(--color-surface)',
                      borderRadius: preset.typography.borderRadius,
                    }}
                  >
                    <div className="w-full flex items-start justify-between gap-2">
                      <div
                        className="w-12 h-12 flex items-center justify-center border rounded-xl transition-transform duration-200 group-hover:scale-105 text-[var(--color-muted)]"
                        style={{
                          borderColor: selected ? 'var(--color-accent)' : 'var(--color-border)',
                          backgroundColor: 'var(--color-panel-subtle)',
                        }}
                      >
                        <TechIcon
                          iconKey={skill.iconKey}
                          colored={isIlluminated}
                          className="w-7 h-7 transition-colors"
                        />
                      </div>
                      <span
                        className="px-1.5 py-0.5 rounded text-[9px] font-sans font-medium border shrink-0"
                        style={{
                          borderColor: 'var(--color-border)',
                          color:
                            skill.level === 'core'
                              ? 'var(--color-text)'
                              : 'var(--color-muted)',
                        }}
                      >
                        {skill.level === 'core' ? 'Core' : language === 'it' ? 'Espl.' : 'Exp.'}
                      </span>
                    </div>
                    <div className="space-y-1">
                      <div className="font-display text-base font-bold tracking-tight">
                        {skill.name}
                      </div>
                      <div className="font-sans text-xs text-[var(--color-muted)]">
                        {skill.category}
                      </div>
                    </div>
                  </InteractiveCard>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SITE_DATA.skills.soft.map((skill) => {
            const Icon = SOFT_ICON_MAP[skill.iconKey];
            return (
              <InteractiveCard
                key={skill.name.it}
                className="p-5 space-y-3"
                style={{ borderRadius: preset.typography.borderRadius }}
              >
                <div
                  className="w-10 h-10 flex items-center justify-center border rounded-lg"
                  style={{
                    borderColor: 'var(--color-border)',
                    backgroundColor: 'var(--color-panel-subtle)',
                  }}
                >
                  <Icon className="w-5 h-5 text-[var(--color-accent)]" />
                </div>
                <div className="space-y-1">
                  <h2 className="font-display text-base font-bold tracking-tight">
                    {skill.name[language]}
                  </h2>
                  <p className="text-xs text-[var(--color-muted)] leading-relaxed">
                    {skill.description[language]}
                  </p>
                </div>
              </InteractiveCard>
            );
          })}
        </div>
      )}
    </PageShell>
  );
};
