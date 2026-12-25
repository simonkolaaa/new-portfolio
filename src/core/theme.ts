export type ThemeMode = 'system' | 'light' | 'dark';
export type ResolvedTheme = 'light' | 'dark';
export type PresetId = 'cobalt' | 'monochrome' | 'violet' | 'amber' | 'crimson';

export const THEME_STORAGE_KEY = 'sk_theme_mode';
export const PRESET_STORAGE_KEY = 'sk_preset_id';
export const LANG_STORAGE_KEY = 'sk_lang';

const VALID_THEME_MODES: readonly ThemeMode[] = ['system', 'light', 'dark'];
const VALID_PRESET_IDS: readonly PresetId[] = ['cobalt', 'monochrome', 'violet', 'amber', 'crimson'];

export function resolveTheme(mode: ThemeMode, systemPrefersDark: boolean): ResolvedTheme {
  if (mode === 'system') {
    return systemPrefersDark ? 'dark' : 'light';
  }
  return mode;
}

export function cycleThemeMode(current: ThemeMode): ThemeMode {
  if (current === 'system') return 'dark';
  if (current === 'dark') return 'light';
  return 'system';
}

export function parseThemeMode(raw: string | null | undefined): ThemeMode {
  if (typeof raw === 'string') {
    const normalized = raw.trim().toLowerCase();
    if ((VALID_THEME_MODES as readonly string[]).includes(normalized)) {
      return normalized as ThemeMode;
    }
  }
  return 'system';
}

export function parsePresetId(raw: string | null | undefined): PresetId | null {
  if (typeof raw === 'string') {
    const normalized = raw.trim().toLowerCase();
    if ((VALID_PRESET_IDS as readonly string[]).includes(normalized)) {
      return normalized as PresetId;
    }
  }
  return null;
}
