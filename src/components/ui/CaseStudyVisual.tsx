import React from 'react';
import { Bot, CheckCircle2, Cpu, Database, QrCode, Terminal, Workflow } from 'lucide-react';

interface CaseStudyVisualProps {
  workId: string;
  className?: string;
}

export const CaseStudyVisual: React.FC<CaseStudyVisualProps> = ({ workId, className }) => {
  const containerClasses =
    className ?? 'aspect-[16/10] w-full border-b';

  if (workId === 'paperclip-ai') {
    return (
      <div
        aria-hidden="true"
        className={`relative overflow-hidden flex items-center justify-center p-4 ${containerClasses}`}
        style={{
          borderColor: 'var(--color-border)',
          background:
            'radial-gradient(circle at 50% 0%, var(--color-glow), transparent 72%), var(--color-panel-subtle)',
        }}
      >
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(to right, var(--color-text) 1px, transparent 1px), linear-gradient(to bottom, var(--color-text) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        />
        <div className="relative flex items-center gap-2 sm:gap-2.5 w-full max-w-[280px] justify-between">
          <div
            className="flex-1 rounded-lg border p-2.5 text-center space-y-1 backdrop-blur-sm transition-transform duration-300 group-hover:-translate-y-0.5"
            style={{
              borderColor: 'var(--color-border)',
              backgroundColor: 'var(--color-surface-elevated)',
            }}
          >
            <Workflow className="w-4 h-4 mx-auto text-[var(--color-accent)]" />
            <div className="font-mono text-[10px] font-medium text-[var(--color-text)]">Plan</div>
          </div>

          <div className="w-3 h-px shrink-0" style={{ backgroundColor: 'var(--color-accent)' }} />

          <div
            className="flex-1 rounded-lg border p-2.5 text-center space-y-1 backdrop-blur-sm transition-transform duration-300 group-hover:-translate-y-1"
            style={{
              borderColor: 'var(--color-accent)',
              backgroundColor: 'var(--color-surface-elevated)',
              boxShadow: '0 8px 24px -10px var(--color-glow)',
            }}
          >
            <Bot className="w-4 h-4 mx-auto text-[var(--color-accent)]" />
            <div className="font-mono text-[10px] font-semibold text-[var(--color-text)]">Agents</div>
          </div>

          <div className="w-3 h-px shrink-0" style={{ backgroundColor: 'var(--color-accent)' }} />

          <div
            className="flex-1 rounded-lg border p-2.5 text-center space-y-1 backdrop-blur-sm transition-transform duration-300 group-hover:-translate-y-0.5"
            style={{
              borderColor: 'var(--color-border)',
              backgroundColor: 'var(--color-surface-elevated)',
            }}
          >
            <CheckCircle2 className="w-4 h-4 mx-auto text-[var(--color-accent)]" />
            <div className="font-mono text-[10px] font-medium text-[var(--color-text)]">Verify</div>
          </div>
        </div>
        <span className="absolute bottom-2.5 right-3 font-mono text-[9px] text-[var(--color-muted)]">
          orchestrator.py · REST
        </span>
      </div>
    );
  }

  if (workId === 'simon-kola-design') {
    return (
      <div
        aria-hidden="true"
        className={`relative overflow-hidden flex items-center justify-center p-4 ${containerClasses}`}
        style={{
          borderColor: 'var(--color-border)',
          background:
            'radial-gradient(circle at 80% 15%, var(--color-glow), transparent 68%), var(--color-panel-subtle)',
        }}
      >
        <div
          className="relative w-[196px] rounded-xl border p-3 space-y-2.5 shadow-lg transition-transform duration-300 group-hover:-translate-y-1"
          style={{
            borderColor: 'var(--color-border)',
            backgroundColor: 'var(--color-surface-elevated)',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold tracking-tight text-[var(--color-text)]">
              Menu · QR Web
            </span>
            <QrCode className="w-3.5 h-3.5 text-[var(--color-accent)]" />
          </div>
          <div className="flex gap-1">
            <span
              className="px-2 py-0.5 rounded text-[8px] font-medium"
              style={{
                backgroundColor: 'var(--color-accent)',
                color: 'var(--color-on-accent)',
              }}
            >
              Speciali
            </span>
            <span
              className="px-2 py-0.5 rounded text-[8px] border text-[var(--color-muted)]"
              style={{ borderColor: 'var(--color-border)' }}
            >
              Drink
            </span>
            <span
              className="px-2 py-0.5 rounded text-[8px] border text-[var(--color-muted)]"
              style={{ borderColor: 'var(--color-border)' }}
            >
              Dolci
            </span>
          </div>
          <div className="space-y-1.5 pt-0.5">
            <div className="flex items-center justify-between text-[9px] text-[var(--color-text)]">
              <span className="h-1.5 w-20 rounded-full bg-[var(--color-border)]" />
              <span className="font-mono text-[var(--color-accent)]">€14</span>
            </div>
            <div className="flex items-center justify-between text-[9px] text-[var(--color-text)]">
              <span className="h-1.5 w-16 rounded-full bg-[var(--color-border)]" />
              <span className="font-mono text-[var(--color-muted)]">€9</span>
            </div>
            <div className="flex items-center justify-between text-[9px] text-[var(--color-text)]">
              <span className="h-1.5 w-24 rounded-full bg-[var(--color-border)]" />
              <span className="font-mono text-[var(--color-muted)]">€12</span>
            </div>
          </div>
        </div>
        <span className="absolute bottom-2.5 right-3 font-mono text-[9px] text-[var(--color-muted)]">
          mobile-first · ui/ux
        </span>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden flex items-center justify-center p-4 ${containerClasses}`}
      style={{
        borderColor: 'var(--color-border)',
        background:
          'radial-gradient(circle at 20% 85%, var(--color-glow), transparent 68%), var(--color-panel-subtle)',
      }}
    >
      <div
        className="relative w-full max-w-[268px] rounded-xl border p-3 font-mono text-[10px] space-y-2 shadow-lg transition-transform duration-300 group-hover:-translate-y-1"
        style={{
          borderColor: 'var(--color-border)',
          backgroundColor: 'var(--color-surface-elevated)',
        }}
      >
        <div
          className="flex items-center justify-between pb-1.5 border-b"
          style={{ borderColor: 'var(--color-border)' }}
        >
          <span className="inline-flex items-center gap-1.5 text-[var(--color-text)]">
            <Terminal className="w-3 h-3 text-[var(--color-accent)]" />
            <span>engine.rs</span>
          </span>
          <span className="text-[9px] text-[var(--color-accent)]">OK</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div
            className="rounded-md border p-2 space-y-0.5"
            style={{
              borderColor: 'var(--color-border)',
              backgroundColor: 'var(--color-panel-subtle)',
            }}
          >
            <div className="inline-flex items-center gap-1 text-[9px] text-[var(--color-muted)]">
              <Cpu className="w-2.5 h-2.5 text-[var(--color-accent)]" />
              <span>workers</span>
            </div>
            <div className="text-[11px] font-semibold text-[var(--color-text)]">Rust / Go</div>
          </div>
          <div
            className="rounded-md border p-2 space-y-0.5"
            style={{
              borderColor: 'var(--color-border)',
              backgroundColor: 'var(--color-panel-subtle)',
            }}
          >
            <div className="inline-flex items-center gap-1 text-[9px] text-[var(--color-muted)]">
              <Database className="w-2.5 h-2.5 text-[var(--color-accent)]" />
              <span>storage</span>
            </div>
            <div className="text-[11px] font-semibold text-[var(--color-text)]">SQL ACID</div>
          </div>
        </div>
        <div className="text-[9px] text-[var(--color-muted)]">$ check --diagnostics passed</div>
      </div>
      <span className="absolute bottom-2.5 right-3 font-mono text-[9px] text-[var(--color-muted)]">
        cli · automation
      </span>
    </div>
  );
};
