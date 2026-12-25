import React, { useState } from 'react';
import { SlidersHorizontal, X, RotateCcw } from 'lucide-react';
import { AESTHETIC_PRESETS, PresetId } from '../../config/aestheticConfig';
import { useExperience } from '../../context/ExperienceContext';

const COLOR_PRESETS: PresetId[] = ['cobalt', 'violet', 'amber', 'crimson'];
const MONO_PRESET: PresetId = 'monochrome';

export const MoodSwitcher: React.FC = () => {
  const {
    presetId,
    preset,
    resolvedTheme,
    setPresetId,
    updateShaderUniform,
    resetPresetUniforms,
    triggerWavePulse,
  } = useExperience();

  const [open, setOpen] = useState(false);

  return (
    <aside
      aria-label="Theme and wave preferences"
      className="fixed bottom-4 left-4 md:bottom-5 md:left-5 z-50 font-mono text-xs select-none"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-label="Open visual theme controls"
          className="flex items-center gap-2 px-3.5 min-h-[44px] border backdrop-blur-md text-[11px] hover:border-[var(--color-accent)] transition-colors shadow-sm"
          style={{
            backgroundColor: 'var(--color-surface-elevated)',
            borderColor: 'var(--color-border)',
            borderRadius: preset.typography.borderRadius,
          }}
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-[var(--color-accent)]" />
          <span>Style</span>
        </button>
      ) : (
        <div
          className="w-[min(280px,calc(100vw-2rem))] border backdrop-blur-xl shadow-2xl overflow-hidden"
          style={{
            backgroundColor: 'var(--color-surface-elevated)',
            borderColor: 'var(--color-border)',
            borderRadius: preset.typography.borderRadius,
          }}
        >
          <div className="px-3.5 py-2 border-b border-[var(--color-border)] flex items-center justify-between">
            <span className="text-[11px] font-medium">Visual Style</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close visual theme controls"
              className="p-1 text-[var(--color-muted)] hover:text-[var(--color-text)]"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="p-3 space-y-3">
            {/* Accent Preset Selector */}
            <div className="grid grid-cols-2 gap-1.5">
              {COLOR_PRESETS.map((id) => {
                const item = AESTHETIC_PRESETS[id];
                const pal = item.palettes[resolvedTheme];
                const active = id === presetId;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setPresetId(id)}
                    className="py-2 px-2 text-[10px] border rounded-md flex items-center justify-center gap-1.5 transition-colors"
                    style={{
                      borderColor: active ? pal.accent : 'var(--color-border)',
                      backgroundColor: active ? 'var(--color-panel-subtle)' : 'transparent',
                      color: active ? 'var(--color-text)' : 'var(--color-muted)',
                    }}
                  >
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: pal.accent }}
                    />
                    <span>{item.name}</span>
                  </button>
                );
              })}
              {(() => {
                const item = AESTHETIC_PRESETS[MONO_PRESET];
                const pal = item.palettes[resolvedTheme];
                const active = MONO_PRESET === presetId;
                return (
                  <button
                    key={MONO_PRESET}
                    type="button"
                    onClick={() => setPresetId(MONO_PRESET)}
                    className="col-span-2 py-2 px-2 text-[10px] border rounded-md flex items-center justify-center gap-1.5 transition-colors"
                    style={{
                      borderColor: active ? pal.accent : 'var(--color-border)',
                      backgroundColor: active ? 'var(--color-panel-subtle)' : 'transparent',
                      color: active ? 'var(--color-text)' : 'var(--color-muted)',
                    }}
                  >
                    <span
                      className="w-2 h-2 rounded-full shrink-0 border border-[var(--color-border)]"
                      style={{ backgroundColor: pal.accent }}
                    />
                    <span>{item.name}</span>
                  </button>
                );
              })()}
            </div>

            {/* Subtle Wave Motion Slider */}
            <label className="block space-y-1">
              <div className="flex justify-between text-[10px] text-[var(--color-muted)]">
                <span>Wave Motion</span>
                <span>{preset.shaderUniforms.uWaveAmplitude.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="1.0"
                step="0.05"
                value={preset.shaderUniforms.uWaveAmplitude}
                onChange={(e) => {
                  updateShaderUniform('uWaveAmplitude', parseFloat(e.target.value));
                  triggerWavePulse(0.5);
                }}
                className="w-full accent-[var(--color-accent)] h-1.5 cursor-pointer"
              />
            </label>

            <button
              type="button"
              onClick={resetPresetUniforms}
              className="w-full py-1.5 text-[10px] border rounded-md text-[var(--color-muted)] hover:text-[var(--color-text)] flex items-center justify-center gap-1.5"
              style={{ borderColor: 'var(--color-border)' }}
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      )}
    </aside>
  );
};
