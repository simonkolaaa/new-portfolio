import React, { createContext, useContext, useState, useEffect, useRef, useMemo } from 'react';
import {
  AESTHETIC_PRESETS,
  AestheticPreset,
  DEFAULT_PRESET_ID,
  PresetId,
  ResolvedTheme,
  ShaderUniformConfig,
  ThemeMode,
  applyAestheticCSSVariables,
  getEffectiveShaderUniforms,
} from '../config/aestheticConfig';
import {
  LANG_STORAGE_KEY,
  PRESET_STORAGE_KEY,
  THEME_STORAGE_KEY,
  cycleThemeMode,
  parsePresetId,
  parseThemeMode,
  resolveTheme,
} from '../core/theme';
import { Language } from '../data/site-data';

export const NAME_FONT_COUNT = 5;

export interface RealtimeInteractionState {
  scrollProgress: number; // 0 to 1
  scrollVelocity: number; // signed velocity from Lenis
  smoothVelocity: number; // damped velocity for wave shader
  pointerX: number; // -1 to 1
  pointerY: number; // -1 to 1
  activeWorkIndex: number | null;
  wavePulse: number; // decaying ripple boost triggered by UI interactions
}

interface ExperienceContextValue {
  presetId: PresetId;
  preset: AestheticPreset;
  setPresetId: (id: PresetId) => void;
  themeMode: ThemeMode;
  resolvedTheme: ResolvedTheme;
  setThemeMode: (mode: ThemeMode) => void;
  cycleTheme: () => void;
  prefersReducedMotion: boolean;
  updateShaderUniform: <K extends keyof ShaderUniformConfig>(
    key: K,
    value: ShaderUniformConfig[K]
  ) => void;
  resetPresetUniforms: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  activeWorkIndex: number | null;
  setActiveWorkIndex: (index: number | null) => void;
  nameFontIndex: number;
  nameFontSwapping: boolean;
  cycleNameFont: (pulse?: boolean) => void;
  triggerWavePulse: (intensity?: number) => void;
  interactionRef: React.MutableRefObject<RealtimeInteractionState>;
}

const ExperienceContext = createContext<ExperienceContextValue | null>(null);

function safeReadStorage(key: string): string | null {
  try {
    return typeof window !== 'undefined' ? window.localStorage.getItem(key) : null;
  } catch {
    return null;
  }
}

function safeWriteStorage(key: string, value: string): void {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(key, value);
    }
  } catch {
    // Ignore restricted storage errors
  }
}

export const ExperienceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [presetId, setPresetIdState] = useState<PresetId>(() => {
    if (typeof window !== 'undefined') {
      const fromUrl = parsePresetId(new URLSearchParams(window.location.search).get('preset'));
      if (fromUrl) return fromUrl;
    }
    return DEFAULT_PRESET_ID;
  });

  const [themeMode, setThemeModeState] = useState<ThemeMode>(() => {
    if (typeof window !== 'undefined') {
      const urlTheme = new URLSearchParams(window.location.search).get('theme');
      if (urlTheme) return parseThemeMode(urlTheme);
      const saved = safeReadStorage(THEME_STORAGE_KEY);
      if (saved) return parseThemeMode(saved);
    }
    return 'dark';
  });

  const [systemPrefersDark, setSystemPrefersDark] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return true;
  });

  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  const [customUniforms, setCustomUniforms] = useState<Partial<ShaderUniformConfig>>({});
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = safeReadStorage(LANG_STORAGE_KEY);
    return saved === 'en' ? 'en' : 'it';
  });
  const [activeWorkIndex, setActiveWorkIndexState] = useState<number | null>(null);
  const [nameFontIndex, setNameFontIndex] = useState<number>(0);
  const [nameFontSwapping, setNameFontSwapping] = useState<boolean>(false);
  const nameSwapTimerRef = useRef<number | null>(null);

  const cycleNameFont = React.useCallback(
    (pulse = false) => {
      if (pulse) {
        interactionRef.current.wavePulse = Math.max(interactionRef.current.wavePulse, 0.45);
      }
      if (prefersReducedMotion) {
        setNameFontIndex((prev) => (prev + 1) % NAME_FONT_COUNT);
        return;
      }
      if (nameSwapTimerRef.current !== null) {
        window.clearTimeout(nameSwapTimerRef.current);
      }
      setNameFontSwapping(true);
      nameSwapTimerRef.current = window.setTimeout(() => {
        setNameFontIndex((prev) => (prev + 1) % NAME_FONT_COUNT);
        setNameFontSwapping(false);
        nameSwapTimerRef.current = null;
      }, 200);
    },
    [prefersReducedMotion]
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (prefersReducedMotion) {
      setNameFontIndex(0);
      setNameFontSwapping(false);
      return;
    }
    const interval = window.setInterval(() => {
      cycleNameFont(false);
    }, 1900);
    return () => {
      window.clearInterval(interval);
      if (nameSwapTimerRef.current !== null) {
        window.clearTimeout(nameSwapTimerRef.current);
        nameSwapTimerRef.current = null;
      }
    };
  }, [prefersReducedMotion, cycleNameFont]);

  const interactionRef = useRef<RealtimeInteractionState>({
    scrollProgress: 0,
    scrollVelocity: 0,
    smoothVelocity: 0,
    pointerX: 0,
    pointerY: 0,
    activeWorkIndex: null,
    wavePulse: 0,
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onMouseMove = (e: MouseEvent) => {
      interactionRef.current.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      interactionRef.current.pointerY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const darkMq = window.matchMedia('(prefers-color-scheme: dark)');
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');

    const onDarkChange = (e: MediaQueryListEvent) => setSystemPrefersDark(e.matches);
    const onMotionChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);

    darkMq.addEventListener('change', onDarkChange);
    motionMq.addEventListener('change', onMotionChange);
    return () => {
      darkMq.removeEventListener('change', onDarkChange);
      motionMq.removeEventListener('change', onMotionChange);
    };
  }, []);

  const resolvedTheme: ResolvedTheme = resolveTheme(themeMode, systemPrefersDark);

  const preset: AestheticPreset = useMemo(() => {
    const basePreset = AESTHETIC_PRESETS[presetId];
    return {
      ...basePreset,
      palette: basePreset.palettes[resolvedTheme],
      shaderUniforms: getEffectiveShaderUniforms(basePreset, resolvedTheme, customUniforms),
    };
  }, [presetId, resolvedTheme, customUniforms]);

  useEffect(() => {
    applyAestheticCSSVariables(preset, resolvedTheme);
  }, [preset, resolvedTheme]);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language;
    }
  }, [language]);

  const setPresetId = (id: PresetId) => {
    setCustomUniforms({});
    setPresetIdState(id);
    safeWriteStorage(PRESET_STORAGE_KEY, id);
    interactionRef.current.wavePulse = 1.0;
  };

  const setThemeMode = (mode: ThemeMode) => {
    setThemeModeState(mode);
    safeWriteStorage(THEME_STORAGE_KEY, mode);
    interactionRef.current.wavePulse = 0.7;
  };

  const cycleTheme = () => {
    setThemeMode(cycleThemeMode(themeMode));
  };

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    safeWriteStorage(LANG_STORAGE_KEY, lang);
  };

  const updateShaderUniform = <K extends keyof ShaderUniformConfig>(
    key: K,
    value: ShaderUniformConfig[K]
  ) => {
    setCustomUniforms((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const resetPresetUniforms = () => {
    setCustomUniforms({});
  };

  const setActiveWorkIndex = (index: number | null) => {
    interactionRef.current.activeWorkIndex = index;
    interactionRef.current.wavePulse = 0.6;
    setActiveWorkIndexState(index);
  };

  const triggerWavePulse = (intensity = 0.9) => {
    interactionRef.current.wavePulse = Math.max(interactionRef.current.wavePulse, intensity);
  };

  return (
    <ExperienceContext.Provider
      value={{
        presetId,
        preset,
        setPresetId,
        themeMode,
        resolvedTheme,
        setThemeMode,
        cycleTheme,
        prefersReducedMotion,
        updateShaderUniform,
        resetPresetUniforms,
        language,
        setLanguage,
        activeWorkIndex,
        setActiveWorkIndex,
        nameFontIndex,
        nameFontSwapping,
        cycleNameFont,
        triggerWavePulse,
        interactionRef,
      }}
    >
      {children}
    </ExperienceContext.Provider>
  );
};

export const useExperience = (): ExperienceContextValue => {
  const ctx = useContext(ExperienceContext);
  if (!ctx) {
    throw new Error('useExperience must be used inside ExperienceProvider');
  }
  return ctx;
};
