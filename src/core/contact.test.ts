import { describe, expect, it } from 'vitest';
import {
  MAX_MESSAGE_LENGTH,
  formatContactPayload,
  getArusFallbackReply,
  validateContactForm,
} from './contact';

const validBase = {
  name: 'Mario Rossi',
  email: 'mario.rossi@example.com',
  message: 'Vorrei collaborare su un progetto web interattivo.',
  privacyAccepted: true,
  website: '',
};

describe('contact validation and helpers', () => {
  it('accepts a valid contact form submission', () => {
    expect(validateContactForm(validBase)).toEqual({
      valid: true,
      isSpam: false,
    });
  });

  it('flags honeypot submissions as spam silently', () => {
    expect(validateContactForm({ ...validBase, website: 'https://spam.bot' })).toEqual({
      valid: true,
      isSpam: true,
    });
  });

  it('rejects empty name', () => {
    expect(validateContactForm({ ...validBase, name: '   ' })).toEqual({
      valid: false,
      isSpam: false,
      errorCode: 'NAME_REQUIRED',
    });
  });

  it('rejects invalid email format', () => {
    expect(validateContactForm({ ...validBase, email: 'not-an-email' })).toEqual({
      valid: false,
      isSpam: false,
      errorCode: 'EMAIL_INVALID',
    });
  });

  it('rejects too short or too long messages', () => {
    expect(validateContactForm({ ...validBase, message: 'Ciao' })).toEqual({
      valid: false,
      isSpam: false,
      errorCode: 'MESSAGE_TOO_SHORT',
    });

    expect(
      validateContactForm({ ...validBase, message: 'a'.repeat(MAX_MESSAGE_LENGTH + 1) })
    ).toEqual({
      valid: false,
      isSpam: false,
      errorCode: 'MESSAGE_TOO_LONG',
    });
  });

  it('rejects submission without GDPR privacy consent', () => {
    expect(validateContactForm({ ...validBase, privacyAccepted: false })).toEqual({
      valid: false,
      isSpam: false,
      errorCode: 'PRIVACY_REQUIRED',
    });
  });

  it('formats payload with selected topic and trimmed fields', () => {
    expect(formatContactPayload('AI & Multi-Agent', { ...validBase, name: '  Mario  ' })).toEqual({
      name: 'Mario',
      email: 'mario.rossi@example.com',
      message: '[AI & Multi-Agent] Vorrei collaborare su un progetto web interattivo.',
    });
  });

  it('returns localized Arus fallback replies', () => {
    const email = 'simonkola.lavoro@gmail.com';
    expect(getArusFallbackReply('Parlami di Paperclip AI', 'it', email)).toContain('Paperclip AI');
    expect(getArusFallbackReply('Tell me about Python and Rust', 'en', email)).toContain('Rust');
    expect(getArusFallbackReply('Come ti contatto?', 'it', email)).toContain(email);
    expect(getArusFallbackReply('Hello there', 'en', email)).toContain('Simon Kola');
  });
});
