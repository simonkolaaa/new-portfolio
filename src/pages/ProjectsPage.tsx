import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, GitBranch, Globe, Star, Users } from 'lucide-react';
import { assetUrl, GITHUB_URL } from '../consts';
import { SITE_DATA } from '../data/site-data';
import { formatRepoUpdatedDate, getRepoShortDescription } from '../core/github';
import { useRecentGitHubRepos } from '../hooks/useRecentGitHubRepos';
import { useExperience } from '../context/ExperienceContext';
import { RouteLink } from '../context/RouterContext';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { CaseStudyVisual } from '../components/ui/CaseStudyVisual';
import { PageShell } from '../components/ui/PageShell';
import { InteractiveCard } from '../components/ui/InteractiveCard';
import { TechIcon } from '../components/ui/TechIcon';

type FilterKey = 'all' | 'ai' | 'web' | 'systems';

export const ProjectsPage: React.FC = () => {
  const { preset, language, triggerWavePulse } = useExperience();
  const [filter, setFilter] = useState<FilterKey>('all');
  const [avatarSrcFailed, setAvatarSrcFailed] = useState(false);
  const { profile, repos, loading, source } = useRecentGitHubRepos(language);

  const filters: { id: FilterKey; label: string }[] = [
    { id: 'all', label: language === 'it' ? 'Tutti' : 'All' },
    { id: 'ai', label: 'AI & Full-Stack' },
    { id: 'web', label: 'Web & Design' },
    { id: 'systems', label: 'Systems' },
  ];

  const works =
    filter === 'all'
      ? SITE_DATA.selectedWorks
      : SITE_DATA.selectedWorks.filter((w) => w.filterKey === filter);

  const profileAvatar = avatarSrcFailed ? assetUrl('/simonkola.png') : profile.avatarUrl;

  return (
    <PageShell className="space-y-16">
      <div>
        <Breadcrumb
          items={[
            { label: 'Home', to: '/' },
            { label: language === 'it' ? 'Progetti' : 'Projects' },
          ]}
        />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="font-sans text-xs font-semibold uppercase tracking-widest text-[var(--color-accent)]">
              Portfolio
            </p>
            <h1 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight">
              {language === 'it' ? (
                <>
                  Progetti &amp;{' '}
                  <span className="font-serif italic font-normal text-[1.12em]">
                    Case Study
                  </span>
                </>
              ) : (
                <>
                  Projects &amp;{' '}
                  <span className="font-serif italic font-normal text-[1.12em]">
                    Case Studies
                  </span>
                </>
              )}
            </h1>
            <p className="text-sm md:text-base text-[var(--color-muted)] leading-relaxed">
              {language === 'it'
                ? 'Apri ogni case study per approfondire sfide tecniche, architettura e stack utilizzato.'
                : 'Open each case study to explore the technical challenge, architecture, and stack.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {filters.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    setFilter(f.id);
                    triggerWavePulse(0.5);
                  }}
                  className="px-3.5 min-h-[40px] border text-xs font-medium rounded-lg transition-colors"
                  style={{
                    borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                    backgroundColor: active ? 'var(--color-accent)' : 'var(--color-surface)',
                    color: active ? 'var(--color-on-accent)' : 'var(--color-muted)',
                  }}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Selected Case Studies */}
      <section className="grid grid-cols-1 gap-6">
        {works.map((work) => {
          const isGitHubLink = work.link.includes('github.com');
          return (
            <InteractiveCard
              key={work.id}
              className="flex flex-col lg:flex-row items-stretch hover:border-[var(--color-accent)] group"
              style={{ borderRadius: preset.typography.borderRadius }}
            >
              <CaseStudyVisual
                workId={work.id}
                className="aspect-[16/10] lg:aspect-auto lg:min-h-[230px] lg:w-[300px] xl:w-[320px] shrink-0 border-b lg:border-b-0 lg:border-r"
              />

              <div className="flex-1 p-6 md:p-7 flex flex-col xl:flex-row xl:items-center justify-between gap-6 min-w-0">
                <div className="space-y-3 max-w-2xl min-w-0">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--color-muted)]">
                    <span className="text-[var(--color-accent)]">{work.index}</span>
                    <span className="font-sans">{work.category[language]}</span>
                    <span>· {work.year}</span>
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight">
                    {work.title}
                  </h2>
                  <p className="text-sm text-[var(--color-muted)] leading-relaxed">
                    {work.description[language]}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {work.stack.map((tech) => (
                      <span
                        key={tech.name}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 font-sans text-xs font-medium text-[var(--color-muted)] border"
                        style={{
                          borderColor: 'var(--color-border)',
                          backgroundColor: 'var(--color-panel-subtle)',
                          borderRadius: '6px',
                        }}
                      >
                        {tech.iconKey && (
                          <TechIcon
                            iconKey={tech.iconKey}
                            colored={false}
                            className="w-3.5 h-3.5 text-[var(--color-muted)]"
                          />
                        )}
                        <span>{tech.name}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap xl:flex-col gap-2.5 shrink-0">
                  <RouteLink
                    to={`/progetti/${work.id}`}
                    className="px-5 min-h-[44px] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-opacity hover:opacity-90 whitespace-nowrap"
                    style={{
                      backgroundColor: 'var(--color-accent)',
                      color: 'var(--color-on-accent)',
                      borderRadius: '8px',
                    }}
                  >
                    <span>{language === 'it' ? 'Apri case study' : 'Read case study'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </RouteLink>
                  <a
                    href={work.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 min-h-[44px] text-sm font-medium border inline-flex items-center justify-center gap-2 hover:border-[var(--color-accent)] transition-colors whitespace-nowrap"
                    style={{
                      borderColor: 'var(--color-border)',
                      borderRadius: '8px',
                    }}
                  >
                    {isGitHubLink && (
                      <TechIcon iconKey="github" colored={false} className="w-4 h-4" />
                    )}
                    <span>{isGitHubLink ? 'GitHub' : 'Live Demo'}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </InteractiveCard>
          );
        })}
      </section>

      {/* GitHub Profile Spotlight & Open Source Repos (Auto-updating Latest 6) */}
      <section className="space-y-6 pt-8 border-t border-[var(--color-border)]">
        {/* GitHub Profile Spotlight Card */}
        <InteractiveCard
          tilt={false}
          className="p-6 md:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-[var(--color-accent)]"
          style={{ borderRadius: preset.typography.borderRadius }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-5 min-w-0">
            <img
              src={profileAvatar}
              alt={`${profile.name} (@${profile.login}) GitHub`}
              width={84}
              height={84}
              loading="lazy"
              onError={() => setAvatarSrcFailed(true)}
              className="w-20 h-20 rounded-full object-cover border-2 shrink-0 shadow-md"
              style={{ borderColor: 'var(--color-accent)' }}
            />

            <div className="space-y-2 min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight">
                  {profile.name}
                </h2>
                <span className="font-mono text-xs text-[var(--color-muted)]">
                  @{profile.login}
                </span>
                {source === 'live' && (
                  <span
                    className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border font-mono text-[10px] text-[var(--color-muted)]"
                    style={{
                      borderColor: 'var(--color-border)',
                      backgroundColor: 'var(--color-panel-subtle)',
                    }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: 'var(--color-accent)' }}
                    />
                    <span>GitHub</span>
                  </span>
                )}
              </div>

              <p className="text-sm text-[var(--color-muted)] leading-relaxed max-w-xl">
                {profile.bio ? `${profile.bio} · ` : ''}
                {language === 'it'
                  ? 'Full-Stack Web Engineering, Python/Flask, React, TypeScript e Rust.'
                  : 'Full-Stack Web Engineering, Python/Flask, React, TypeScript, and Rust.'}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-0.5 font-mono text-[11px]">
                <span
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[var(--color-text)]"
                  style={{
                    borderColor: 'var(--color-border)',
                    backgroundColor: 'var(--color-panel-subtle)',
                  }}
                >
                  <GitBranch className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                  <span>
                    {profile.publicRepos}{' '}
                    {language === 'it' ? 'Repository' : 'Repositories'}
                  </span>
                </span>
                <span
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[var(--color-muted)]"
                  style={{
                    borderColor: 'var(--color-border)',
                    backgroundColor: 'var(--color-panel-subtle)',
                  }}
                >
                  <Users className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                  <span>
                    {profile.followers} followers · {profile.following} following
                  </span>
                </span>
              </div>
            </div>
          </div>

          <a
            href={profile.htmlUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-5 min-h-[44px] text-sm font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-opacity hover:opacity-90 shadow-lg"
            style={{
              backgroundColor: 'var(--color-accent)',
              color: 'var(--color-on-accent)',
              borderRadius: '8px',
            }}
          >
            <TechIcon iconKey="github" colored={false} className="w-4 h-4" />
            <span>{language === 'it' ? 'Apri profilo GitHub' : 'Open GitHub profile'}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </InteractiveCard>

        {/* Section Header (auto-updating, no manual refresh button) */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--color-accent)]">
            <GitBranch className="w-4 h-4" />
            <span>{language === 'it' ? 'Repository GitHub' : 'GitHub Repositories'}</span>
          </div>

          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-mono text-[var(--color-muted)] hover:text-[var(--color-text)] inline-flex items-center gap-1"
          >
            <span>github.com/simonkolaaa</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {loading && repos.length === 0
            ? Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={`repo-skeleton-${idx}`}
                  aria-hidden="true"
                  className="p-5 h-[206px] border animate-pulse flex flex-col justify-between"
                  style={{
                    borderColor: 'var(--color-border)',
                    backgroundColor: 'var(--color-surface)',
                    borderRadius: preset.typography.borderRadius,
                  }}
                >
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <div className="h-3 w-20 rounded bg-[var(--color-panel-subtle)]" />
                      <div className="h-3 w-16 rounded bg-[var(--color-panel-subtle)]" />
                    </div>
                    <div className="h-5 w-32 rounded bg-[var(--color-panel-subtle)]" />
                    <div className="h-3 w-full rounded bg-[var(--color-panel-subtle)]" />
                    <div className="h-3 w-2/3 rounded bg-[var(--color-panel-subtle)]" />
                  </div>
                  <div className="h-3 w-24 rounded bg-[var(--color-panel-subtle)]" />
                </div>
              ))
            : repos.map((repo) => {
                const updatedLabel = formatRepoUpdatedDate(repo.pushedAt, language);
                const shortDesc = getRepoShortDescription(repo, language);
                const primaryUrl = repo.websiteUrl ?? repo.url;

                return (
                  <InteractiveCard
                    key={`${repo.owner}/${repo.name}`}
                    className="p-5 h-full flex flex-col justify-between gap-4 hover:border-[var(--color-accent)] group"
                    style={{ borderRadius: preset.typography.borderRadius }}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--color-muted)]">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="truncate">{repo.owner}</span>
                          {repo.isFork && (
                            <span
                              className="px-1.5 py-0.5 text-[9px] uppercase tracking-wider rounded border shrink-0"
                              style={{
                                borderColor: 'var(--color-border)',
                                backgroundColor: 'var(--color-panel-subtle)',
                              }}
                            >
                              Fork
                            </span>
                          )}
                        </div>
                        <span className="inline-flex items-center gap-1.5 shrink-0">
                          <TechIcon iconKey={repo.iconKey} className="w-3.5 h-3.5" />
                          <span>{repo.language}</span>
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <a
                          href={primaryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-display text-base font-bold group-hover:text-[var(--color-accent)] transition-colors break-words after:content-[''] after:absolute after:inset-0 focus-visible:outline-none"
                        >
                          {repo.name}
                        </a>
                      </div>

                      <p className="text-xs md:text-sm text-[var(--color-muted)] leading-relaxed line-clamp-3">
                        {shortDesc}
                      </p>
                    </div>

                    <div className="font-mono text-[11px] flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--color-border)]">
                      <div className="flex items-center gap-2.5 text-[var(--color-muted)] min-w-0">
                        {updatedLabel && <span className="shrink-0">{updatedLabel}</span>}
                        {repo.stars > 0 && (
                          <span className="inline-flex items-center gap-1 shrink-0">
                            <Star className="w-3 h-3" />
                            <span>{repo.stars}</span>
                          </span>
                        )}
                      </div>

                      {repo.websiteUrl ? (
                        <div className="flex items-center gap-2.5 shrink-0">
                          <a
                            href={repo.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative z-10 text-[var(--color-muted)] hover:text-[var(--color-text)] transition-colors"
                          >
                            GitHub
                          </a>
                          <span
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded font-medium"
                            style={{
                              backgroundColor: 'var(--color-accent)',
                              color: 'var(--color-on-accent)',
                            }}
                          >
                            <Globe className="w-3 h-3" />
                            <span>{language === 'it' ? 'Sito live' : 'Live site'}</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </span>
                        </div>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[var(--color-text)] shrink-0">
                          <span>{language === 'it' ? 'Codice' : 'Code'}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                        </span>
                      )}
                    </div>
                  </InteractiveCard>
                );
              })}
        </div>
      </section>
    </PageShell>
  );
};
