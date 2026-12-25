import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, X, Mail } from 'lucide-react';
import { ARUS_API_URL, CONTACT_EMAIL } from '../../consts';
import { useExperience } from '../../context/ExperienceContext';
import { RouteLink } from '../../context/RouterContext';
import { getArusFallbackReply } from '../../core/contact';

interface ChatMessage {
  sender: 'system' | 'user';
  text: string;
}

export const ArusAssistant: React.FC = () => {
  const { preset, language } = useExperience();
  const [isOpen, setIsOpen] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: 'system',
      text:
        language === 'it'
          ? 'Ciao! Sono Arus, l’assistente AI di Simon Kola. Chiedimi dei progetti, dello stack tecnico o di come contattarlo.'
          : "Hello! I'm Arus, Simon Kola's AI Assistant. Ask me about his projects, tech stack, or how to reach him.",
    },
  ]);

  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handleSend = async () => {
    const trimmed = inputVal.trim();
    if (!trimmed || loading) return;

    setMessages((prev) => [...prev, { sender: 'user', text: trimmed }]);
    setInputVal('');
    setLoading(true);

    try {
      const response = await fetch(ARUS_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed }),
      });
      const data = await response.json();
      if (response.ok && data.reply) {
        setMessages((prev) => [...prev, { sender: 'system', text: data.reply }]);
      } else {
        setMessages((prev) => [
          ...prev,
          { sender: 'system', text: getArusFallbackReply(trimmed, language, CONTACT_EMAIL) },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        { sender: 'system', text: getArusFallbackReply(trimmed, language, CONTACT_EMAIL) },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed bottom-4 right-4 md:bottom-5 md:right-5 z-50"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      {isOpen && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label="Arus — AI Assistant"
          className="mb-3 w-[min(350px,calc(100vw-2rem))] border backdrop-blur-xl shadow-2xl overflow-hidden flex flex-col"
          style={{
            backgroundColor: 'var(--color-surface-elevated)',
            borderColor: 'var(--color-border)',
            borderRadius: preset.typography.borderRadius,
          }}
        >
          <div
            className="px-4 py-2.5 border-b flex items-center justify-between"
            style={{
              borderColor: 'var(--color-border)',
              backgroundColor: 'var(--color-panel-subtle)',
            }}
          >
            <span className="font-mono text-xs font-medium">Arus — AI Assistant</span>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="min-h-[36px] min-w-[36px] flex items-center justify-center text-[var(--color-muted)] hover:text-[var(--color-text)]"
              aria-label={language === 'it' ? 'Chiudi AI Assistant' : 'Close AI Assistant'}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div
            className="px-4 py-1.5 border-b text-[11px] text-[var(--color-muted)]"
            style={{ borderColor: 'var(--color-border)' }}
          >
            {language === 'it'
              ? 'Assistente basato su Intelligenza Artificiale (AI Act UE).'
              : 'AI-powered assistant (EU AI Act notice).'}
          </div>

          <div className="p-4 h-56 overflow-y-auto space-y-2.5 text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className="max-w-[85%] px-3 py-2 border leading-relaxed"
                  style={{
                    borderColor: m.sender === 'user' ? 'var(--color-text)' : 'var(--color-border)',
                    backgroundColor:
                      m.sender === 'user' ? 'var(--color-accent)' : 'var(--color-surface)',
                    color: m.sender === 'user' ? 'var(--color-on-accent)' : 'var(--color-text)',
                    borderRadius: '8px',
                  }}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
              <div role="status" aria-live="polite" className="font-mono text-[11px] text-[var(--color-muted)]">
                {language === 'it' ? 'Elaborazione...' : 'Thinking...'}
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Direct Human Contact Fallback */}
          <div
            className="px-4 py-2 border-t flex items-center justify-between text-[11px]"
            style={{
              borderColor: 'var(--color-border)',
              backgroundColor: 'var(--color-panel-subtle)',
            }}
          >
            <span className="text-[var(--color-muted)]">
              {language === 'it' ? 'Contatto diretto:' : 'Talk to Simon:'}
            </span>
            <div className="flex items-center gap-3 font-medium">
              <a href={`mailto:${CONTACT_EMAIL}`} className="hover:underline inline-flex items-center gap-1">
                <Mail className="w-3 h-3" />
                <span>Email</span>
              </a>
              <RouteLink to="/contatti" onClick={() => setIsOpen(false)} className="hover:underline">
                {language === 'it' ? 'Modulo' : 'Form'}
              </RouteLink>
            </div>
          </div>

          <div
            className="p-2 border-t flex items-center gap-2"
            style={{ borderColor: 'var(--color-border)' }}
          >
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              aria-label={language === 'it' ? 'Chiedi ad Arus AI' : 'Ask Arus AI'}
              placeholder={language === 'it' ? 'Scrivi una domanda...' : 'Ask a question...'}
              className="flex-1 bg-transparent text-base px-2.5 py-2 min-h-[44px] focus:outline-none placeholder:text-[var(--color-muted)]"
            />
            <button
              type="button"
              onClick={handleSend}
              disabled={loading}
              aria-label={language === 'it' ? 'Invia messaggio' : 'Send message'}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg hover:opacity-85 transition-opacity"
              style={{
                backgroundColor: 'var(--color-accent)',
                color: 'var(--color-on-accent)',
              }}
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Chiudi Arus AI' : 'Apri Arus AI'}
        className="ml-auto flex items-center gap-2 px-4 min-h-[44px] border backdrop-blur-md text-xs font-semibold hover:border-[var(--color-accent)] transition-colors shadow-lg"
        style={{
          backgroundColor: 'var(--color-surface-elevated)',
          borderColor: 'var(--color-border)',
          borderRadius: '9999px',
        }}
      >
        <span
          className="w-2 h-2 rounded-full shrink-0 animate-pulse"
          style={{ backgroundColor: 'var(--color-accent)' }}
          aria-hidden="true"
        />
        <Bot className="w-4 h-4 text-[var(--color-accent)]" />
        <span>{isOpen ? (language === 'it' ? 'Chiudi' : 'Close') : 'Arus AI'}</span>
      </button>
    </div>
  );
};
