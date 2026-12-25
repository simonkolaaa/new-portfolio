import React, { useState, useEffect, useRef } from 'react';
import { Play, CheckCircle2, Terminal, ArrowRight } from 'lucide-react';
import { SITE_DATA } from '../../data/site-data';
import { useExperience } from '../../context/ExperienceContext';
import { InteractiveCard } from './InteractiveCard';

const TAB_METRICS: readonly { units: string; latency: string }[] = [
  { units: '3 agents', latency: '142ms' },
  { units: '3 stages', latency: '84ms' },
  { units: '4 workers', latency: '38ms' },
];

export const HeroMicroDemo: React.FC = () => {
  const { preset, language, prefersReducedMotion, triggerWavePulse } = useExperience();
  const [tabIdx, setTabIdx] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const autoPlayedRef = useRef(false);

  const tab = SITE_DATA.hero.demoTabs[tabIdx];
  const metric = TAB_METRICS[tabIdx] ?? TAB_METRICS[0];

  // Trigger a single lightweight showcase sweep on initial load so users notice interactivity
  useEffect(() => {
    if (prefersReducedMotion || autoPlayedRef.current) return;
    autoPlayedRef.current = true;
    const startTimer = window.setTimeout(() => {
      setActiveStep(0);
      setIsRunning(true);
    }, 650);
    return () => window.clearTimeout(startTimer);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!isRunning) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => {
        if (prev >= tab.steps.length - 1) {
          setIsRunning(false);
          return prev;
        }
        return prev + 1;
      });
      triggerWavePulse(0.6);
    }, 650);
    return () => window.clearInterval(timer);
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
          <span className="font-mono text-xs text-[var(--color-text)] truncate">
            {tab.filename}
          </span>
        </div>

        <button
          type="button"
          onClick={handleRunFlow}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[34px] rounded-md font-sans text-[11px] font-semibold border transition-all hover:opacity-90 shrink-0"
          style={{
            borderColor: 'var(--color-accent)',
            backgroundColor: isRunning ? 'var(--color-accent)' : 'var(--color-glow)',
            color: isRunning ? 'var(--color-on-accent)' : 'var(--color-text)',
          }}
        >
          <Play className="w-3 h-3 fill-current" />
          <span>
            {isRunning
              ? language === 'it'
                ? 'In esecuzione...'
                : 'Running...'
              : language === 'it'
                ? 'Simula flusso'
                : 'Run flow'}
          </span>
        </button>
      </div>

      {/* Domain Tabs */}
      <div
        role="tablist"
        aria-label={language === 'it' ? 'Anteprima architetture' : 'Architecture preview'}
        className="grid grid-cols-3 border-b font-sans text-[11px] sm:text-xs"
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
              className="py-2.5 px-1.5 sm:px-2 min-h-[42px] border-b-2 transition-colors truncate"
              style={{
                borderBottomColor: active ? 'var(--color-accent)' : 'transparent',
                color: active ? 'var(--color-text)' : 'var(--color-muted)',
                fontWeight: active ? 600 : 500,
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
              className="w-full text-left p-3.5 border rounded-lg transition-all flex items-start gap-3"
              style={{
                borderColor: isCurrent ? 'var(--color-accent)' : 'var(--color-border)',
                backgroundColor: isCurrent ? 'var(--color-panel-subtle)' : 'transparent',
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
                  <span className="font-mono text-[var(--color-accent)] mr-1.5">
                    0{sIdx + 1}
                  </span>
                  {step.title[language]}
                </div>
                <div
                  className="font-mono text-[11px] leading-snug break-words"
                  style={{
                    color: isCurrent ? 'var(--color-text)' : 'var(--color-muted)',
                    opacity: isCurrent ? 0.9 : 0.85,
                  }}
                >
                  {step.log}
                </div>
              </div>
            </button>
          );
        })}

        {/* Compact Dynamic Status Bar */}
        <div
          className="pt-3 mt-2 border-t flex flex-wrap items-center justify-between gap-x-3 gap-y-1 font-mono text-[11px]"
          style={{ borderColor: 'var(--color-border)' }}
        >
          <span className="inline-flex items-center gap-2 text-[var(--color-text)] min-w-0 truncate">
            <span
              className={`w-2 h-2 rounded-full shrink-0 ${isRunning ? 'animate-pulse' : ''}`}
              style={{ backgroundColor: 'var(--color-accent)' }}
            />
            <span className="truncate">
              {isRunning
                ? language === 'it'
                  ? `Status: Running step ${activeStep + 1}/${tab.steps.length}`
                  : `Status: Running step ${activeStep + 1}/${tab.steps.length}`
                : language === 'it'
                  ? 'Status: Ready — clicca per simulare'
                  : 'Status: Ready — click to simulate'}
            </span>
          </span>
          <span className="text-[var(--color-muted)] shrink-0">
            {metric.units} · {metric.latency}
          </span>
        </div>

        {/* Accessible live status readout */}
        <div role="status" aria-live="polite" className="sr-only">
          {tab.label}: {tab.steps[activeStep].title[language]}
        </div>
      </div>
    </InteractiveCard>
  );
};
