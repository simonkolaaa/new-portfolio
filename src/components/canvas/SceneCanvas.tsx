import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { SilkBackground } from './SilkBackground';
import { BackgroundField } from './BackgroundField';
import { useExperience } from '../../context/ExperienceContext';

export const SceneCanvas: React.FC = () => {
  const { preset } = useExperience();

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none transition-colors duration-500"
      style={{ backgroundColor: 'var(--color-bg)' }}
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5], fov: 46, near: 0.1, far: 40 }}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: 'high-performance',
        }}
      >
        <Suspense fallback={null}>
          <SilkBackground />
          <BackgroundField />
        </Suspense>
      </Canvas>

      {/* Subtle central radial vignette so free-standing text stays ultra-legible */}
      <div
        className="absolute inset-0 pointer-events-none transition-colors duration-500"
        style={{
          background:
            'radial-gradient(ellipse 68% 64% at 50% 42%, var(--color-vignette) 0%, transparent 100%)',
        }}
      />

      {/* Ultra-subtle architectural dot pattern for crisp editorial depth */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-500"
        style={{
          opacity: preset.postFX.gridOverlayOpacity * 2.2,
          backgroundImage: 'radial-gradient(var(--color-text) 0.75px, transparent 0.75px)',
          backgroundSize: '28px 28px',
          maskImage: 'radial-gradient(ellipse 90% 70% at 50% 35%, black 15%, transparent 90%)',
          WebkitMaskImage: 'radial-gradient(ellipse 90% 70% at 50% 35%, black 15%, transparent 90%)',
        }}
      />
    </div>
  );
};
