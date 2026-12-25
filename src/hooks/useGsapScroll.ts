import { useEffect, RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useGsapScroll(
  containerRef: RefObject<HTMLElement | null>,
  prefersReducedMotion: boolean,
  dependencyKey?: string
): void {
  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const targets = el.querySelectorAll('[data-reveal]');
      if (!targets.length) return;

      gsap.fromTo(
        targets,
        { y: 16, opacity: 0.94 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [containerRef, prefersReducedMotion, dependencyKey]);
}
