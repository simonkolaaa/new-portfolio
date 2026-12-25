import React, { useEffect } from 'react';
import Lenis from 'lenis';
import { SHOW_3D_SCENE, SHOW_ARUS_AI } from './consts';
import { ExperienceProvider, useExperience } from './context/ExperienceContext';
import { RouterProvider, useRouter } from './context/RouterContext';
import { SceneCanvas } from './components/canvas/SceneCanvas';
import { NavbarHUD } from './components/sections/NavbarHUD';
import { SiteFooter } from './components/sections/SiteFooter';
import { MoodSwitcher } from './components/ui/MoodSwitcher';
import { ArusAssistant } from './components/ui/ArusAssistant';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { SkillsPage } from './pages/SkillsPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { parsePresetId } from './core/theme';

const PortfolioApp: React.FC = () => {
  const { preset, language, prefersReducedMotion, setPresetId, interactionRef } =
    useExperience();
  const { route } = useRouter();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const urlPreset = parsePresetId(new URLSearchParams(window.location.search).get('preset'));
      if (urlPreset) {
        setPresetId(urlPreset);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      const updateNativeScroll = () => {
        const doc = document.documentElement;
        const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
        interactionRef.current.scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
        interactionRef.current.scrollVelocity = 0;
        interactionRef.current.smoothVelocity = 0;
      };
      updateNativeScroll();
      window.addEventListener('scroll', updateNativeScroll, { passive: true });
      return () => window.removeEventListener('scroll', updateNativeScroll);
    }

    const lenis = new Lenis({
      lerp: preset.physics.lenisLerp,
      duration: preset.physics.lenisDuration,
      wheelMultiplier: preset.physics.wheelMultiplier,
      smoothWheel: true,
    });

    lenis.on('scroll', (e: { progress: number; velocity: number }) => {
      interactionRef.current.scrollProgress = e.progress || 0;
      interactionRef.current.scrollVelocity = e.velocity || 0;
    });

    let rafId: number;
    const raf = (time: number) => {
      lenis.raf(time);
      interactionRef.current.smoothVelocity +=
        (interactionRef.current.scrollVelocity - interactionRef.current.smoothVelocity) * 0.14;
      interactionRef.current.scrollVelocity *= 0.92;
      rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [
    interactionRef,
    prefersReducedMotion,
    preset.physics.lenisLerp,
    preset.physics.lenisDuration,
    preset.physics.wheelMultiplier,
  ]);

  const renderPage = () => {
    switch (route.page) {
      case 'home':
        return <HomePage />;
      case 'about':
        return <AboutPage />;
      case 'projects':
        return <ProjectsPage />;
      case 'project-detail':
        return <ProjectDetailPage projectId={route.id} />;
      case 'skills':
        return <SkillsPage />;
      case 'contact':
        return <ContactPage />;
      case 'not-found':
        return <NotFoundPage />;
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col text-[var(--color-text)] selection:bg-[var(--color-accent)] selection:text-[var(--color-on-accent)]">
      <a href="#main-content" className="skip-nav">
        {language === 'it' ? 'Salta al contenuto principale' : 'Skip to main content'}
      </a>

      {SHOW_3D_SCENE && <SceneCanvas />}

      <NavbarHUD />

      <main
        id="main-content"
        tabIndex={-1}
        className="relative z-10 flex-1 overflow-x-clip focus:outline-none"
      >
        {renderPage()}
      </main>

      <div className="relative z-10">
        <SiteFooter />
      </div>

      {SHOW_3D_SCENE && <MoodSwitcher />}
      {SHOW_ARUS_AI && <ArusAssistant />}
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ExperienceProvider>
      <RouterProvider>
        <PortfolioApp />
      </RouterProvider>
    </ExperienceProvider>
  );
};

export default App;
