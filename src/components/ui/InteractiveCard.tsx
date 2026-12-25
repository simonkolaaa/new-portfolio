import React, { useRef } from 'react';
import { useExperience } from '../../context/ExperienceContext';

interface InteractiveCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  tilt?: boolean;
}

export const InteractiveCard: React.FC<InteractiveCardProps> = ({
  children,
  className = '',
  tilt = true,
  style,
  onMouseMove,
  onMouseLeave,
  ...rest
}) => {
  const { prefersReducedMotion } = useExperience();
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      el.style.setProperty('--spot-x', `${x}px`);
      el.style.setProperty('--spot-y', `${y}px`);

      if (tilt && !prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
        const px = x / rect.width - 0.5;
        const py = y / rect.height - 0.5;
        el.style.transform = `perspective(1000px) rotateX(${-py * 4.5}deg) rotateY(${px * 5.5}deg) translateY(-2px)`;
      }
    }
    onMouseMove?.(e);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    if (ref.current) {
      ref.current.style.transform = '';
    }
    onMouseLeave?.(e);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`spotlight-card relative overflow-hidden border backdrop-blur-md transition-[transform,border-color,box-shadow] duration-200 will-change-transform ${className}`}
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
};
