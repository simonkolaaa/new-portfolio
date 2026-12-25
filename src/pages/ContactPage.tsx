import React, { useState } from 'react';
import {
  Send,
  Mail,
  Github,
  Instagram,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Clock,
} from 'lucide-react';
import {
  assetUrl,
  CONTACT_API_URL,
  CONTACT_EMAIL,
  GITHUB_URL,
  INSTAGRAM_URL,
} from '../consts';
import { useExperience } from '../context/ExperienceContext';
import {
  MAX_MESSAGE_LENGTH,
  formatContactPayload,
  validateContactForm,
  ContactValidationErrorCode,
} from '../core/contact';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { PageShell } from '../components/ui/PageShell';
import { InteractiveCard } from '../components/ui/InteractiveCard';

const ERROR_MESSAGES: Record<ContactValidationErrorCode, { it: string; en: string }> = {
  NAME_REQUIRED: {
    it: 'Inserisci il tuo nome prima di inviare.',
    en: 'Please enter your name before sending.',
  },
  EMAIL_INVALID: {
    it: 'Inserisci un indirizzo email valido.',
    en: 'Please enter a valid email address.',
  },
  MESSAGE_TOO_SHORT: {
    it: 'Il messaggio deve contenere almeno 10 caratteri.',
    en: 'Your message must be at least 10 characters long.',
  },
  MESSAGE_TOO_LONG: {
    it: `Il messaggio supera il limite di ${MAX_MESSAGE_LENGTH} caratteri.`,
    en: `Your message exceeds the ${MAX_MESSAGE_LENGTH}-character limit.`,
  },
  PRIVACY_REQUIRED: {
    it: 'Accetta l’informativa sulla privacy per poter inviare il messaggio.',
    en: 'Please accept the Privacy Policy to send your message.',
  },
};

export const ContactPage: React.FC = () => {
  const { preset, language, triggerWavePulse } = useExperience();
  const [selectedTopic, setSelectedTopic] = useState<string>('Full-Stack / Web');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    privacyAccepted: false,
    website: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [feedbackMsg, setFeedbackMsg] = useState('');
  const [copied, setCopied] = useState(false);

  const topics =
    language === 'it'
      ? ['Full-Stack / Web', 'AI & Multi-Agent', 'Backend / Rust / Python', 'Collaborazione']
      : ['Full-Stack / Web', 'AI & Multi-Agent', 'Backend / Rust / Python', 'Collaboration'];

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(CONTACT_EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validation = validateContactForm(formData);
    if (validation.isSpam) {
      setStatus('sent');
      setFeedbackMsg(
        language === 'it' ? 'Messaggio inviato con successo!' : 'Message sent successfully!'
      );
      setFormData({ name: '', email: '', message: '', privacyAccepted: false, website: '' });
      return;
    }

    if (!validation.valid && validation.errorCode) {
      setStatus('error');
      setFeedbackMsg(ERROR_MESSAGES[validation.errorCode][language]);
      return;
    }

    setStatus('sending');
    setFeedbackMsg('');
    triggerWavePulse(0.9);

    try {
      const response = await fetch(CONTACT_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formatContactPayload(selectedTopic, formData)),
      });
      const data = await response.json();

      if (response.ok) {
        setStatus('sent');
        setFeedbackMsg(
          data.success ||
            (language === 'it'
              ? 'Messaggio inviato con successo a Simon Kola!'
              : 'Message sent! Simon Kola will reply shortly.')
        );
        setFormData({ name: '', email: '', message: '', privacyAccepted: false, website: '' });
      } else {
        setStatus('error');
        setFeedbackMsg(
          data.error ||
            (language === 'it'
              ? `Puoi scrivere direttamente a: ${CONTACT_EMAIL}`
              : `Email directly at: ${CONTACT_EMAIL}`)
        );
      }
    } catch {
      setStatus('error');
      setFeedbackMsg(
        language === 'it'
          ? `Errore di rete: riprova o scrivi direttamente a ${CONTACT_EMAIL}.`
          : `Network error: please retry or email ${CONTACT_EMAIL} directly.`
      );
    }
  };

  return (
    <PageShell className="space-y-8">
      <div>
        <Breadcrumb
          items={[
            { label: 'Home', to: '/' },
            { label: language === 'it' ? 'Contatti' : 'Contact' },
          ]}
        />

        <div className="space-y-2 max-w-2xl">
          <p className="font-sans text-xs font-semibold uppercase tracking-widest text-[var(--color-accent)]">
            {language === 'it' ? 'Canali diretti' : 'Direct channels'}
          </p>
          <h1 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight">
            {language === 'it' ? (
              <>
                Parliamo del tuo{' '}
                <span className="font-serif italic font-normal text-[1.12em]">progetto</span>
              </>
            ) : (
              <>
                Let’s talk about your{' '}
                <span className="font-serif italic font-normal text-[1.12em]">project</span>
              </>
            )}
          </h1>
          <p className="text-sm md:text-base text-[var(--color-muted)] leading-relaxed">
            {language === 'it'
              ? 'Per opportunità lavorative, consulenze o collaborazioni tecniche, scrivimi direttamente oppure compila il modulo.'
              : 'For job opportunities, consulting, or technical collaborations, email me directly or use the form below.'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Direct Channels + Availability */}
        <div className="lg:col-span-5 space-y-4">
          <InteractiveCard
            className="p-5 flex flex-wrap items-center justify-between gap-3"
            style={{ borderRadius: preset.typography.borderRadius }}
          >
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="flex items-center gap-2.5 hover:text-[var(--color-accent)] transition-colors min-h-[40px]"
            >
              <Mail className="w-4 h-4 text-[var(--color-accent)] shrink-0" />
              <span className="font-sans text-xs font-medium break-all">{CONTACT_EMAIL}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="px-3 min-h-[38px] border font-sans text-xs font-medium flex items-center gap-1.5 hover:border-[var(--color-accent)] transition-colors rounded-md"
              style={{ borderColor: 'var(--color-border)' }}
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? (language === 'it' ? 'Copiata' : 'Copied') : 'Copy'}</span>
            </button>
          </InteractiveCard>

          <div className="grid grid-cols-2 gap-4">
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="block group">
              <InteractiveCard
                className="p-5 flex items-center justify-between group-hover:border-[var(--color-accent)]"
                style={{ borderRadius: preset.typography.borderRadius }}
              >
                <span className="flex items-center gap-2 text-sm font-medium">
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-[var(--color-muted)]" />
              </InteractiveCard>
            </a>

            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="block group">
              <InteractiveCard
                className="p-5 flex items-center justify-between group-hover:border-[var(--color-accent)]"
                style={{ borderRadius: preset.typography.borderRadius }}
              >
                <span className="flex items-center gap-2 text-sm font-medium">
                  <Instagram className="w-4 h-4" />
                  <span>Instagram</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-[var(--color-muted)]" />
              </InteractiveCard>
            </a>
          </div>

          <InteractiveCard
            tilt={false}
            className="p-5 space-y-3"
            style={{ borderRadius: preset.typography.borderRadius }}
          >
            <div className="flex items-center gap-2 text-xs font-semibold text-[var(--color-text)]">
              <span
                className="w-2 h-2 rounded-full shrink-0 animate-pulse"
                style={{ backgroundColor: 'var(--color-accent)' }}
              />
              <span>
                {language === 'it' ? 'Stato & Disponibilità' : 'Status & Availability'}
              </span>
            </div>
            <p className="text-sm text-[var(--color-muted)] leading-relaxed">
              {language === 'it'
                ? 'Disponibile per collaborazioni software, architetture AI e ruoli Full-Stack — Italia & Remoto.'
                : 'Available for software collaborations, AI architectures, and Full-Stack roles — Italy & Remote.'}
            </p>
            <div className="flex items-center gap-2 pt-1 text-xs text-[var(--color-muted)]">
              <Clock className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" />
              <span>
                {language === 'it'
                  ? 'Risposta tipica entro 24 ore'
                  : 'Typical reply within 24 hours'}
              </span>
            </div>
          </InteractiveCard>
        </div>

        {/* Right: Compact Above-the-Fold Form */}
        <div className="lg:col-span-7">
          <InteractiveCard
            tilt={false}
            className="p-5 md:p-6"
            style={{ borderRadius: preset.typography.borderRadius }}
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-4 relative">
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: '-9999px',
                  width: '1px',
                  height: '1px',
                  overflow: 'hidden',
                }}
              >
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                />
              </div>

              <div className="space-y-1.5">
                <span className="block font-sans text-xs font-medium text-[var(--color-muted)]">
                  {language === 'it' ? 'Argomento' : 'Topic'}
                </span>
                <div className="flex flex-wrap gap-2">
                  {topics.map((topic) => {
                    const active = selectedTopic === topic;
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => setSelectedTopic(topic)}
                        className="px-3 min-h-[38px] border text-xs font-medium rounded-md transition-colors"
                        style={{
                          borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                          backgroundColor: active
                            ? 'var(--color-accent)'
                            : 'var(--color-panel-subtle)',
                          color: active ? 'var(--color-on-accent)' : 'var(--color-muted)',
                        }}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block font-sans text-xs font-medium text-[var(--color-muted)] mb-1.5">
                    {language === 'it' ? 'Nome' : 'Name'}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder={language === 'it' ? 'Il tuo nome' : 'Your name'}
                    className="w-full px-3.5 py-2.5 min-h-[44px] border focus:border-[var(--color-accent)] focus:outline-none text-base rounded-lg"
                    style={{
                      backgroundColor: 'var(--color-panel-subtle)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-text)',
                    }}
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block font-sans text-xs font-medium text-[var(--color-muted)] mb-1.5">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full px-3.5 py-2.5 min-h-[44px] border focus:border-[var(--color-accent)] focus:outline-none text-base rounded-lg"
                    style={{
                      backgroundColor: 'var(--color-panel-subtle)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-text)',
                    }}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="contact-message" className="block font-sans text-xs font-medium text-[var(--color-muted)]">
                    {language === 'it' ? 'Messaggio' : 'Message'}
                  </label>
                  <span className="font-mono text-[10px] text-[var(--color-muted)]">
                    {formData.message.length} / {MAX_MESSAGE_LENGTH}
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  maxLength={MAX_MESSAGE_LENGTH}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder={
                    language === 'it'
                      ? 'Scrivi il tuo messaggio o proposta...'
                      : 'Write your message or proposal...'
                  }
                  className="w-full px-3.5 py-2.5 border focus:border-[var(--color-accent)] focus:outline-none text-base resize-none rounded-lg"
                  style={{
                    backgroundColor: 'var(--color-panel-subtle)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                  }}
                />
              </div>

              <label
                htmlFor="contact-privacy"
                className="flex items-start gap-3 min-h-[44px] text-xs text-[var(--color-muted)] leading-relaxed select-none"
              >
                <input
                  id="contact-privacy"
                  name="privacyAccepted"
                  type="checkbox"
                  autoComplete="off"
                  required
                  checked={formData.privacyAccepted}
                  onChange={(e) =>
                    setFormData({ ...formData, privacyAccepted: e.target.checked })
                  }
                  className="mt-0.5 w-4 h-4 shrink-0 accent-[var(--color-accent)]"
                />
                <span>
                  {language === 'it' ? (
                    <>
                      Ho letto l’{' '}
                      <a
                        href={assetUrl('/privacy-policy.html')}
                        className="text-[var(--color-text)] underline underline-offset-2"
                      >
                        Informativa Privacy
                      </a>{' '}
                      e acconsento al trattamento dei dati inseriti per ricevere una risposta.
                    </>
                  ) : (
                    <>
                      I have read the{' '}
                      <a
                        href={assetUrl('/privacy-policy.html')}
                        className="text-[var(--color-text)] underline underline-offset-2"
                      >
                        Privacy Policy
                      </a>{' '}
                      and consent to the processing of my data to receive a reply.
                    </>
                  )}
                </span>
              </label>

              {feedbackMsg && (
                <div
                  role="status"
                  aria-live="polite"
                  className="p-3 border text-xs flex items-center gap-2 rounded-lg"
                  style={{
                    borderColor: 'var(--color-border)',
                    backgroundColor: 'var(--color-panel-subtle)',
                    color: 'var(--color-text)',
                  }}
                >
                  {status === 'error' ? (
                    <AlertCircle className="w-4 h-4 shrink-0" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                  )}
                  <span>{feedbackMsg}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full min-h-[46px] py-3 text-sm font-medium flex items-center justify-center gap-2 transition-opacity hover:opacity-90 rounded-lg"
                style={{
                  backgroundColor: 'var(--color-accent)',
                  color: 'var(--color-on-accent)',
                }}
              >
                <Send className="w-4 h-4" />
                <span>
                  {status === 'sending'
                    ? language === 'it'
                      ? 'Invio in corso...'
                      : 'Sending...'
                    : language === 'it'
                      ? 'Invia messaggio'
                      : 'Send message'}
                </span>
              </button>
            </form>
          </InteractiveCard>
        </div>
      </div>
    </PageShell>
  );
};
