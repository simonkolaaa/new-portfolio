export const MIN_MESSAGE_LENGTH = 10;
export const MAX_MESSAGE_LENGTH = 2000;

export interface ContactFormInput {
  name: string;
  email: string;
  message: string;
  privacyAccepted: boolean;
  website: string; // honeypot field
}

export type ContactValidationErrorCode =
  | 'NAME_REQUIRED'
  | 'EMAIL_INVALID'
  | 'MESSAGE_TOO_SHORT'
  | 'MESSAGE_TOO_LONG'
  | 'PRIVACY_REQUIRED';

export interface ContactValidationResult {
  valid: boolean;
  isSpam: boolean;
  errorCode?: ContactValidationErrorCode;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(input: ContactFormInput): ContactValidationResult {
  // Silent honeypot trap: bots filling the hidden website field are flagged as spam
  if (input.website.trim().length > 0) {
    return { valid: true, isSpam: true };
  }

  if (input.name.trim().length === 0) {
    return { valid: false, isSpam: false, errorCode: 'NAME_REQUIRED' };
  }

  if (!EMAIL_PATTERN.test(input.email.trim())) {
    return { valid: false, isSpam: false, errorCode: 'EMAIL_INVALID' };
  }

  const trimmedMessage = input.message.trim();
  if (trimmedMessage.length < MIN_MESSAGE_LENGTH) {
    return { valid: false, isSpam: false, errorCode: 'MESSAGE_TOO_SHORT' };
  }

  if (trimmedMessage.length > MAX_MESSAGE_LENGTH) {
    return { valid: false, isSpam: false, errorCode: 'MESSAGE_TOO_LONG' };
  }

  if (!input.privacyAccepted) {
    return { valid: false, isSpam: false, errorCode: 'PRIVACY_REQUIRED' };
  }

  return { valid: true, isSpam: false };
}

export function formatContactPayload(
  topic: string,
  input: ContactFormInput
): { name: string; email: string; message: string } {
  return {
    name: input.name.trim(),
    email: input.email.trim(),
    message: `[${topic}] ${input.message.trim()}`,
  };
}

export function getArusFallbackReply(
  query: string,
  language: 'it' | 'en',
  email: string
): string {
  const q = query.toLowerCase();

  if (q.includes('paperclip') || q.includes('agent') || q.includes('ai')) {
    return language === 'it'
      ? 'Paperclip AI Agent System è l’architettura software multi-agente sviluppata da Simon Kola in Python, Flask, React e TypeScript per orchestrare workflow complessi e sviluppo assistito da AI.'
      : 'Paperclip AI Agent System is Simon Kola’s multi-agent software architecture built with Python, Flask, React, and TypeScript to orchestrate complex AI workflows.';
  }

  if (
    q.includes('stack') ||
    q.includes('skill') ||
    q.includes('linguagg') ||
    q.includes('rust') ||
    q.includes('python')
  ) {
    return language === 'it'
      ? 'Il Core Stack di Simon Kola comprende Python, React, TypeScript, Flask, Rust, Go, SQL, Three.js / WebGL, Tailwind CSS e Git.'
      : 'Simon Kola’s Core Stack spans Python, React, TypeScript, Flask, Rust, Go, SQL, Three.js / WebGL, Tailwind CSS, and Git.';
  }

  if (
    q.includes('contatt') ||
    q.includes('contact') ||
    q.includes('mail') ||
    q.includes('lavor') ||
    q.includes('collabor')
  ) {
    return language === 'it'
      ? `Puoi contattare direttamente Simon Kola via email a ${email} oppure tramite il modulo Contatti in fondo alla pagina.`
      : `You can reach Simon Kola directly at ${email} or via the Contact form at the bottom of the page.`;
  }

  return language === 'it'
    ? `Simon Kola è un Creative Full-Stack Developer, AI Architect & Digital Designer attivo in Italia. Esplora i progetti nella pagina o scrivi direttamente a ${email}.`
    : `Simon Kola is an Italy-based Creative Full-Stack Developer, AI Architect & Digital Designer. Explore the Selected Works on this page or reach out directly at ${email}.`;
}
