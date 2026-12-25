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
} from 'lucide-react';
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

function findProjectRoute(projectName: string): string | null {
  const match = SITE_DATA.selectedWorks.find((w) => w.title === projectName);
  return match ? `/progetti/${match.id}` : null;
}

export const SkillsPage: React.FC = () => {
  const { preset, language, triggerWavePulse } = useExperience();
  const [activeTab, setActiveTab] = useState<SkillsTab>('technical');
  const [category, setCategory] = useState<TechCategory>('ALL');
  const [selectedSkill, setSelectedSkill] = useState<TechnicalSkill>(
    SITE_DATA.skills.technical[0]
  );

  const categories: TechCategory[] = ['ALL', 'Backend', 'Frontend', 'Systems & Data', 'Tooling'];

  const visibleSkills =
    category === 'ALL'
      ? SITE_DATA.skills.technical
      : SITE_DATA.skills.technical.filter((s) => s.category === category);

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
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)]">
              Stack &amp; Approach
            </p>
            <h1 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight">
              {SITE_DATA.skills.heading[language]}
            </h1>
            <p className="text-sm md:text-base text-[var(--color-muted)] leading-relaxed">
              {language === 'it'
                ? 'Seleziona una tecnologia per vedere dove la utilizzo concretamente nei miei progetti.'
                : 'Select any technology to see where I apply it in real projects.'}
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
              className="px-4 min-h-[40px] text-xs font-medium rounded-md transition-colors"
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
              className="px-4 min-h-[40px] text-xs font-medium rounded-md transition-colors"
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
          {/* Category Filter Chips */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className="px-3.5 min-h-[38px] text-xs font-mono border rounded-lg transition-colors"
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
            className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-5"
            style={{ borderRadius: preset.typography.borderRadius }}
          >
            <div className="flex items-center gap-4">
              <div
                className="w-14 h-14 flex items-center justify-center border rounded-xl shrink-0"
                style={{
                  borderColor: 'var(--color-border)',
                  backgroundColor: 'var(--color-panel-subtle)',
                }}
              >
                <TechIcon iconKey={selectedSkill.iconKey} className="w-8 h-8" />
              </div>
              <div>
                <div className="font-display text-xl font-bold">{selectedSkill.name}</div>
                <div className="font-mono text-xs text-[var(--color-muted)]">
                  {selectedSkill.tag}
                </div>
              </div>
            </div>

            <p className="text-sm text-[var(--color-muted)] max-w-md leading-relaxed">
              {selectedSkill.usageSummary[language]}
            </p>

            <div className="flex flex-wrap gap-1.5">
              {selectedSkill.relatedProjects.map((proj) => {
                const to = findProjectRoute(proj);
                return to ? (
                  <RouteLink
                    key={proj}
                    to={to}
                    className="px-2.5 py-1 font-mono text-[10px] border rounded-md hover:border-[var(--color-accent)] transition-colors"
                    style={{
                      borderColor: 'var(--color-border)',
                      backgroundColor: 'var(--color-panel-subtle)',
                    }}
                  >
                    {proj} →
                  </RouteLink>
                ) : (
                  <span
                    key={proj}
                    className="px-2.5 py-1 font-mono text-[10px] border rounded-md"
                    style={{
                      borderColor: 'var(--color-border)',
                      backgroundColor: 'var(--color-panel-subtle)',
                    }}
                  >
                    {proj}
                  </span>
                );
              })}
            </div>
          </InteractiveCard>

          {/* Icon Cards Grid (Zero Percentages) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {visibleSkills.map((skill) => {
              const selected = selectedSkill.name === skill.name;
              return (
                <button
                  key={skill.name}
                  type="button"
                  onClick={() => {
                    setSelectedSkill(skill);
                    triggerWavePulse(0.6);
                  }}
                  onMouseEnter={() => setSelectedSkill(skill)}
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
                    <div
                      className="w-12 h-12 flex items-center justify-center border rounded-xl transition-transform duration-200 group-hover:scale-110"
                      style={{
                        borderColor: 'var(--color-border)',
                        backgroundColor: 'var(--color-panel-subtle)',
                      }}
                    >
                      <TechIcon iconKey={skill.iconKey} className="w-7 h-7" />
                    </div>
                    <div className="space-y-1">
                      <div className="font-display text-base font-bold tracking-tight">
                        {skill.name}
                      </div>
                      <div className="font-mono text-[11px] text-[var(--color-muted)]">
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
