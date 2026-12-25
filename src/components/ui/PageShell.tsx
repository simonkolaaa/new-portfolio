import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useExperience } from '../../context/ExperienceContext';

interface PageShellProps {
  children: React.ReactNode;
  className?: string;
}

export const PageShell: React.FC<PageShellProps> = ({ children, className = '' }) => {
  const { prefersReducedMotion } = useExperience();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: 12, opacity: 0.94 },
        { y: 0, opacity: 1, duration: 0.45, ease: 'power3.out', clearProps: 'transform,opacity' }
      );
    }, el);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <div
      ref={ref}
      className={`relative max-w-6xl mx-auto px-4 md:px-10 pt-28 md:pt-32 pb-20 ${className}`}
    >
      {children}
    </div>
  );
};
