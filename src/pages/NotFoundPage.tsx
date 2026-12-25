import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useExperience } from '../context/ExperienceContext';
import { RouteLink } from '../context/RouterContext';
import { PageShell } from '../components/ui/PageShell';
import { MagneticButton } from '../components/ui/MagneticButton';

export const NotFoundPage: React.FC = () => {
  const { preset, language } = useExperience();

  return (
    <PageShell className="min-h-[70vh] flex flex-col items-center justify-center text-center space-y-5">
      <div className="font-mono text-7xl md:text-8xl font-bold text-[var(--color-accent)]">
        404
      </div>
      <h1 className="font-display text-2xl md:text-3xl font-bold">
        {language === 'it' ? 'Pagina non trovata' : 'Page not found'}
      </h1>
      <p className="text-sm text-[var(--color-muted)] max-w-md">
        {language === 'it'
          ? 'La pagina richiesta non esiste o è stata spostata.'
          : 'The page you requested does not exist or has moved.'}
      </p>
      <MagneticButton>
        <RouteLink
          to="/"
          className="px-5 min-h-[44px] text-sm font-medium inline-flex items-center gap-2"
          style={{
            backgroundColor: 'var(--color-accent)',
            color: 'var(--color-on-accent)',
            borderRadius: preset.typography.borderRadius,
          }}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{language === 'it' ? 'Torna alla Home' : 'Back to Home'}</span>
        </RouteLink>
      </MagneticButton>
    </PageShell>
  );
};
