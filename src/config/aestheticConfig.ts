import { PresetId, ResolvedTheme, ThemeMode } from '../core/theme';

export type { PresetId, ResolvedTheme, ThemeMode };

export interface ThemePalette {
  bg: string;
  surface: string;
  surfaceElevated: string;
  panelSubtle: string;
  text: string;
  muted: string;
  accent: string;
  accentSecondary: string;
  onAccent: string;
  border: string;
  glow: string;
}

export interface ShaderUniformConfig {
  uWaveAmplitude: number;
  uWaveFrequency: number;
  uWaveSpeed: number;
  uColorSurface: string;
  uColorLine: string;
  uColorGlow: string;
  uLineOpacity: number;
  uParticleCount: number;
  uParticleSize: number;
}

export interface AestheticPresetDefinition {
  id: PresetId;
  name: string;
  description: string;
  palettes: Record<ResolvedTheme, ThemePalette>;
  typography: {
    fontDisplay: string;
    fontSans: string;
    fontMono: string;
    borderRadius: string;
  };
  postFX: {
    gridOverlayOpacity: number;
  };
  physics: {
    lenisLerp: number;
    lenisDuration: number;
    wheelMultiplier: number;
  };
  shaderUniforms: ShaderUniformConfig;
}

export interface AestheticPreset extends AestheticPresetDefinition {
  palette: ThemePalette;
}

const SHARED_TYPOGRAPHY = {
  fontDisplay: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
  fontSans: "'Inter', system-ui, -apple-system, sans-serif",
  fontMono: "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace",
  borderRadius: '12px',
};

export const AESTHETIC_PRESETS: Record<PresetId, AestheticPresetDefinition> = {
  cobalt: {
    id: 'cobalt',
    name: 'Cobalt',
    description:
      'Stile executive moderno (nero ardesia, bianco nitido e luce blu cobalto) con onda topografica WebGL interattiva.',
    palettes: {
      dark: {
        bg: '#090A0F',
        surface: 'rgba(17, 19, 27, 0.78)',
        surfaceElevated: 'rgba(23, 26, 36, 0.94)',
        panelSubtle: 'rgba(255, 255, 255, 0.045)',
        text: '#F8FAFC',
        muted: '#B4BDCB',
        accent: '#3B82F6',
        accentSecondary: '#E2E8F0',
        onAccent: '#FFFFFF',
        border: 'rgba(148, 163, 184, 0.16)',
        glow: 'rgba(59, 130, 246, 0.18)',
      },
      light: {
        bg: '#FFFFFF',
        surface: 'rgba(255, 255, 255, 0.88)',
        surfaceElevated: 'rgba(248, 250, 252, 0.98)',
        panelSubtle: 'rgba(15, 23, 42, 0.04)',
        text: '#0F172A',
        muted: '#3F4D63',
        accent: '#2563EB',
        accentSecondary: '#334155',
        onAccent: '#FFFFFF',
        border: 'rgba(15, 23, 42, 0.11)',
        glow: 'rgba(37, 99, 235, 0.12)',
      },
    },
    typography: SHARED_TYPOGRAPHY,
    postFX: {
      gridOverlayOpacity: 0.035,
    },
    physics: {
      lenisLerp: 0.09,
      lenisDuration: 1.15,
      wheelMultiplier: 1.0,
    },
    shaderUniforms: {
      uWaveAmplitude: 0.42,
      uWaveFrequency: 0.4,
      uWaveSpeed: 0.42,
      uColorSurface: '#0F172A',
      uColorLine: '#3B82F6',
      uColorGlow: '#60A5FA',
      uLineOpacity: 0.17,
      uParticleCount: 380,
      uParticleSize: 1.9,
    },
  },

  monochrome: {
    id: 'monochrome',
    name: 'Mono',
    description:
      'Minimalismo svizzero in nero, bianco e grigio neutro con maglia architettonica argento/grafite.',
    palettes: {
      dark: {
        bg: '#09090B',
        surface: 'rgba(18, 18, 22, 0.80)',
        surfaceElevated: 'rgba(24, 24, 28, 0.94)',
        panelSubtle: 'rgba(255, 255, 255, 0.045)',
        text: '#FAFAFA',
        muted: '#B8B8C2',
        accent: '#FFFFFF',
        accentSecondary: '#D4D4D8',
        onAccent: '#09090B',
        border: 'rgba(255, 255, 255, 0.11)',
        glow: 'rgba(255, 255, 255, 0.10)',
      },
      light: {
        bg: '#FAFAFA',
        surface: 'rgba(255, 255, 255, 0.88)',
        surfaceElevated: 'rgba(255, 255, 255, 0.98)',
        panelSubtle: 'rgba(9, 9, 11, 0.04)',
        text: '#09090B',
        muted: '#3F3F46',
        accent: '#09090B',
        accentSecondary: '#3F3F46',
        onAccent: '#FAFAFA',
        border: 'rgba(9, 9, 11, 0.11)',
        glow: 'rgba(9, 9, 11, 0.08)',
      },
    },
    typography: SHARED_TYPOGRAPHY,
    postFX: {
      gridOverlayOpacity: 0.03,
    },
    physics: {
      lenisLerp: 0.09,
      lenisDuration: 1.15,
      wheelMultiplier: 1.0,
    },
    shaderUniforms: {
      uWaveAmplitude: 0.5,
      uWaveFrequency: 0.38,
      uWaveSpeed: 0.38,
      uColorSurface: '#18181B',
      uColorLine: '#A1A1AA',
      uColorGlow: '#FFFFFF',
      uLineOpacity: 0.15,
      uParticleCount: 340,
      uParticleSize: 1.8,
    },
  },

  violet: {
    id: 'violet',
    name: 'Violet',
    description:
      'Ossidiana profonda e luce viola elettrica per un profilo creativo e tecnologico d’impatto.',
    palettes: {
      dark: {
        bg: '#0A0910',
        surface: 'rgba(19, 15, 36, 0.80)',
        surfaceElevated: 'rgba(26, 20, 48, 0.94)',
        panelSubtle: 'rgba(255, 255, 255, 0.045)',
        text: '#F8FAFC',
        muted: '#B4BDCB',
        accent: '#8B5CF6',
        accentSecondary: '#E2E8F0',
        onAccent: '#FFFFFF',
        border: 'rgba(148, 163, 184, 0.16)',
        glow: 'rgba(139, 92, 246, 0.20)',
      },
      light: {
        bg: '#FFFFFF',
        surface: 'rgba(255, 255, 255, 0.88)',
        surfaceElevated: 'rgba(248, 250, 252, 0.98)',
        panelSubtle: 'rgba(15, 23, 42, 0.04)',
        text: '#0F172A',
        muted: '#475569',
        accent: '#6D28D9',
        accentSecondary: '#334155',
        onAccent: '#FFFFFF',
        border: 'rgba(15, 23, 42, 0.11)',
        glow: 'rgba(109, 40, 217, 0.12)',
      },
    },
    typography: SHARED_TYPOGRAPHY,
    postFX: {
      gridOverlayOpacity: 0.032,
    },
    physics: {
      lenisLerp: 0.09,
      lenisDuration: 1.15,
      wheelMultiplier: 1.0,
    },
    shaderUniforms: {
      uWaveAmplitude: 0.42,
      uWaveFrequency: 0.42,
      uWaveSpeed: 0.4,
      uColorSurface: '#130F24',
      uColorLine: '#8B5CF6',
      uColorGlow: '#A78BFA',
      uLineOpacity: 0.17,
      uParticleCount: 360,
      uParticleSize: 1.9,
    },
  },

  amber: {
    id: 'amber',
    name: 'Amber',
    description:
      'Grafite calda e accenti ambra raffinati per un’estetica editoriale sicura e professionale.',
    palettes: {
      dark: {
        bg: '#0C0A08',
        surface: 'rgba(24, 19, 13, 0.80)',
        surfaceElevated: 'rgba(32, 25, 17, 0.94)',
        panelSubtle: 'rgba(255, 255, 255, 0.045)',
        text: '#F8FAFC',
        muted: '#BEB6AE',
        accent: '#F59E0B',
        accentSecondary: '#E7E5E4',
        onAccent: '#090A0F',
        border: 'rgba(168, 162, 158, 0.16)',
        glow: 'rgba(245, 158, 11, 0.18)',
      },
      light: {
        bg: '#FFFFFF',
        surface: 'rgba(255, 255, 255, 0.88)',
        surfaceElevated: 'rgba(248, 250, 252, 0.98)',
        panelSubtle: 'rgba(15, 23, 42, 0.04)',
        text: '#0F172A',
        muted: '#475569',
        accent: '#B45309',
        accentSecondary: '#334155',
        onAccent: '#FFFFFF',
        border: 'rgba(15, 23, 42, 0.11)',
        glow: 'rgba(180, 83, 9, 0.12)',
      },
    },
    typography: SHARED_TYPOGRAPHY,
    postFX: {
      gridOverlayOpacity: 0.032,
    },
    physics: {
      lenisLerp: 0.09,
      lenisDuration: 1.15,
      wheelMultiplier: 1.0,
    },
    shaderUniforms: {
      uWaveAmplitude: 0.42,
      uWaveFrequency: 0.42,
      uWaveSpeed: 0.4,
      uColorSurface: '#1B140A',
      uColorLine: '#D97706',
      uColorGlow: '#FBBF24',
      uLineOpacity: 0.17,
      uParticleCount: 360,
      uParticleSize: 1.9,
    },
  },

  crimson: {
    id: 'crimson',
    name: 'Crimson',
    description:
      'Nero vellutato e riflessi cremisi misurati per un carattere deciso ma sempre executive.',
    palettes: {
      dark: {
        bg: '#0D090B',
        surface: 'rgba(25, 14, 19, 0.80)',
        surfaceElevated: 'rgba(34, 18, 25, 0.94)',
        panelSubtle: 'rgba(255, 255, 255, 0.045)',
        text: '#F8FAFC',
        muted: '#B4BDCB',
        accent: '#F43F5E',
        accentSecondary: '#E2E8F0',
        onAccent: '#FFFFFF',
        border: 'rgba(148, 163, 184, 0.16)',
        glow: 'rgba(244, 63, 94, 0.18)',
      },
      light: {
        bg: '#FFFFFF',
        surface: 'rgba(255, 255, 255, 0.88)',
        surfaceElevated: 'rgba(248, 250, 252, 0.98)',
        panelSubtle: 'rgba(15, 23, 42, 0.04)',
        text: '#0F172A',
        muted: '#475569',
        accent: '#BE123C',
        accentSecondary: '#334155',
        onAccent: '#FFFFFF',
        border: 'rgba(15, 23, 42, 0.11)',
        glow: 'rgba(190, 18, 60, 0.12)',
      },
    },
    typography: SHARED_TYPOGRAPHY,
    postFX: {
      gridOverlayOpacity: 0.032,
    },
    physics: {
      lenisLerp: 0.09,
      lenisDuration: 1.15,
      wheelMultiplier: 1.0,
    },
    shaderUniforms: {
      uWaveAmplitude: 0.42,
      uWaveFrequency: 0.42,
      uWaveSpeed: 0.4,
      uColorSurface: '#1D0D13',
      uColorLine: '#E11D48',
      uColorGlow: '#FB7185',
      uLineOpacity: 0.17,
      uParticleCount: 360,
      uParticleSize: 1.9,
    },
  },
};

export const DEFAULT_PRESET_ID: PresetId = 'monochrome';

export function getEffectiveShaderUniforms(
  preset: AestheticPresetDefinition,
  resolvedTheme: ResolvedTheme,
  customUniforms?: Partial<ShaderUniformConfig>
): ShaderUniformConfig {
  const base: ShaderUniformConfig = {
    ...preset.shaderUniforms,
    ...customUniforms,
  };

  if (resolvedTheme === 'light') {
    const lightAccent = preset.palettes.light.accent;
    return {
      ...base,
      uColorSurface: '#F1F5F9',
      uColorLine: preset.id === 'monochrome' ? '#52525B' : lightAccent,
      uColorGlow: lightAccent,
      uLineOpacity: preset.id === 'monochrome' ? 0.13 : 0.15,
    };
  }

  return base;
}

export function applyAestheticCSSVariables(
  preset: AestheticPreset,
  resolvedTheme: ResolvedTheme
): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  const palette = preset.palette;

  root.dataset.theme = resolvedTheme;
  root.classList.toggle('dark', resolvedTheme === 'dark');

  root.style.setProperty('--color-bg', palette.bg);
  root.style.setProperty('--color-surface', palette.surface);
  root.style.setProperty('--color-surface-elevated', palette.surfaceElevated);
  root.style.setProperty('--color-panel-subtle', palette.panelSubtle);
  root.style.setProperty('--color-text', palette.text);
  root.style.setProperty('--color-muted', palette.muted);
  root.style.setProperty('--color-accent', palette.accent);
  root.style.setProperty('--color-accent-secondary', palette.accentSecondary);
  root.style.setProperty('--color-on-accent', palette.onAccent);
  root.style.setProperty('--color-border', palette.border);
  root.style.setProperty('--color-glow', palette.glow);
  root.style.setProperty(
    '--color-vignette',
    resolvedTheme === 'dark' ? 'rgba(9, 10, 15, 0.58)' : 'rgba(255, 255, 255, 0.45)'
  );
  root.style.setProperty('--font-display', preset.typography.fontDisplay);
  root.style.setProperty('--font-sans', preset.typography.fontSans);
  root.style.setProperty('--font-mono', preset.typography.fontMono);
  root.style.setProperty('--radius-ui', preset.typography.borderRadius);

  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  if (themeColorMeta) {
    themeColorMeta.setAttribute('content', palette.bg);
  }
}
