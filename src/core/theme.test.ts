import { describe, expect, it } from 'vitest';
import {
  cycleThemeMode,
  parsePresetId,
  parseThemeMode,
  resolveTheme,
} from './theme';

describe('theme pure domain helpers', () => {
  it('resolves explicit light and dark modes regardless of system preference', () => {
    expect(resolveTheme('dark', false)).toBe('dark');
    expect(resolveTheme('dark', true)).toBe('dark');
    expect(resolveTheme('light', true)).toBe('light');
    expect(resolveTheme('light', false)).toBe('light');
  });

  it('resolves system mode according to system preference', () => {
    expect(resolveTheme('system', true)).toBe('dark');
    expect(resolveTheme('system', false)).toBe('light');
  });

  it('cycles theme mode in order system -> dark -> light -> system', () => {
    expect(cycleThemeMode('system')).toBe('dark');
    expect(cycleThemeMode('dark')).toBe('light');
    expect(cycleThemeMode('light')).toBe('system');
  });

  it('parses theme mode safely with fallback to system', () => {
    expect(parseThemeMode('dark')).toBe('dark');
    expect(parseThemeMode(' LIGHT ')).toBe('light');
    expect(parseThemeMode('system')).toBe('system');
    expect(parseThemeMode('neon')).toBe('system');
    expect(parseThemeMode(null)).toBe('system');
    expect(parseThemeMode(undefined)).toBe('system');
  });

  it('parses valid executive preset ids and returns null otherwise', () => {
    expect(parsePresetId('cobalt')).toBe('cobalt');
    expect(parsePresetId(' MONOCHROME ')).toBe('monochrome');
    expect(parsePresetId('violet')).toBe('violet');
    expect(parsePresetId(' AMBER ')).toBe('amber');
    expect(parsePresetId('crimson')).toBe('crimson');
    expect(parsePresetId('emerald')).toBeNull();
    expect(parsePresetId('cyber-chrome')).toBeNull();
    expect(parsePresetId(null)).toBeNull();
  });
});
