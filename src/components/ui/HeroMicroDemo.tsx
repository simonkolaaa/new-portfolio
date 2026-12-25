import React, { useState, useEffect } from 'react';
import { Play, CheckCircle2, Terminal, ArrowRight } from 'lucide-react';
import { SITE_DATA } from '../../data/site-data';
import { useExperience } from '../../context/ExperienceContext';
import { TechIcon } from './TechIcon';
import { InteractiveCard } from './InteractiveCard';

export const HeroMicroDemo: React.FC = () => {
  const { preset, language, triggerWavePulse } = useExperience();
  const [tabIdx, setTabIdx] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const tab = SITE_DATA.hero.demoTabs[tabIdx];

  useEffect(() => {
    if (!isRunning) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => {
        if (prev >= tab.steps.length - 1) {
          setIsRunning(false);
          return prev;
        }
        return prev + 1;
      });
      triggerWavePulse(0.7);
    }, 650);
    return () => clearInterval(timer);
  }, [isRunning, tab.steps.length, triggerWavePulse]);

  const handleSelectTab = (idx: number) => {
    setTabIdx(idx);
    setActiveStep(0);
    setIsRunning(false);
    triggerWavePulse(0.5);
  };

  const handleRunFlow = () => {
    setActiveStep(0);
    setIsRunning(true);
    triggerWavePulse(1.0);
  };

  return (
    <InteractiveCard
      tilt={false}
      className="w-full shadow-2xl"
      style={{
        borderRadius: preset.typography.borderRadius,
        boxShadow: '0 24px 60px -24px var(--color-glow)',
      }}
    >
      {/* Window Chrome */}
      <div
        className="px-4 py-3 border-b flex items-center justify-between gap-2"
        style={{
          borderColor: 'var(--color-border)',
          backgroundColor: 'var(--color-panel-subtle)',
        }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <Terminal className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" />
          <span className="font-mono text-[11px] text-[var(--color-muted)] truncate">
            {tab.filename}
          </span>
        </div>

        <button
          type="button"
          onClick={handleRunFlow}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 min-h-[30px] rounded-md font-mono text-[10px] font-medium border transition-colors"
          style={{
            borderColor: 'var(--color-accent)',
            backgroundColor: isRunning ? 'var(--color-accent)' : 'transparent',
            color: isRunning ? 'var(--color-on-accent)' : 'var(--color-accent)',
          }}
        >
          <Play className="w-2.5 h-2.5 fill-current" />
          <span>{language === 'it' ? 'Simula flusso' : 'Run flow'}</span>
        </button>
      </div>

      {/* Domain Tabs */}
      <div
        role="tablist"
        aria-label={language === 'it' ? 'Anteprima architetture' : 'Architecture preview'}
        className="grid grid-cols-3 border-b font-mono text-[11px]"
        style={{ borderColor: 'var(--color-border)' }}
      >
        {SITE_DATA.hero.demoTabs.map((item, idx) => {
          const active = idx === tabIdx;
          return (
            <button
              key={item.id}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => handleSelectTab(idx)}
              className="py-2.5 px-2 min-h-[40px] border-b-2 transition-colors truncate"
              style={{
                borderBottomColor: active ? 'var(--color-accent)' : 'transparent',
                color: active ? 'var(--color-text)' : 'var(--color-muted)',
                fontWeight: active ? 600 : 400,
              }}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Interactive Pipeline Steps */}
      <div className="p-4 sm:p-5 space-y-2.5">
        {tab.steps.map((step, sIdx) => {
          const isCurrent = sIdx === activeStep;
          const isDone = sIdx < activeStep;
          return (
            <button
              key={step.log}
              type="button"
              onClick={() => {
                setActiveStep(sIdx);
                setIsRunning(false);
                triggerWavePulse(0.45);
              }}
              className="w-full text-left p-3 border rounded-lg transition-all flex items-start gap-3"
              style={{
                borderColor: isCurrent ? 'var(--color-accent)' : 'var(--color-border)',
                backgroundColor: isCurrent
                  ? 'var(--color-panel-subtle)'
                  : 'transparent',
              }}
            >
              <span className="mt-0.5 shrink-0">
                {isDone || (isCurrent && !isRunning) ? (
                  <CheckCircle2
                    className="w-4 h-4"
                    style={{
                      color: isCurrent ? 'var(--color-accent)' : 'var(--color-muted)',
                    }}
                  />
                ) : (
                  <ArrowRight
                    className="w-4 h-4"
                    style={{
                      color: isCurrent ? 'var(--color-accent)' : 'var(--color-muted)',
                    }}
                  />
                )}
              </span>
              <div className="min-w-0 flex-1 space-y-1">
                <div className="text-xs font-semibold text-[var(--color-text)]">
                  0{sIdx + 1} · {step.title[language]}
                </div>
                <div className="font-mono text-[10px] text-[var(--color-muted)] break-words">
                  {step.log}
                </div>
              </div>
            </button>
          );
        })}

        {/* Stack Badges Row */}
        <div
          className="pt-3 mt-2 border-t flex flex-wrap items-center gap-2"
          style={{ borderColor: 'var(--color-border)' }}
        >
          {tab.stack.map((tool) => (
            <span
              key={tool.name}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 border rounded-md font-mono text-[10px] text-[var(--color-muted)]"
              style={{
                borderColor: 'var(--color-border)',
                backgroundColor: 'var(--color-panel-subtle)',
              }}
            >
              {tool.iconKey && <TechIcon iconKey={tool.iconKey} className="w-3.5 h-3.5" />}
              <span>{tool.name}</span>
            </span>
          ))}
        </div>

        {/* Accessible live status readout */}
        <div role="status" aria-live="polite" className="sr-only">
          {tab.label}: {tab.steps[activeStep].title[language]}
        </div>
      </div>
    </InteractiveCard>
  );
};
