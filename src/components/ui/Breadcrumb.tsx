import React from 'react';
import { ChevronRight } from 'lucide-react';
import { RouteLink } from '../../context/RouterContext';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export const Breadcrumb: React.FC<{ items: BreadcrumbItem[] }> = ({ items }) => {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 font-sans text-xs text-[var(--color-muted)]">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className="w-3.5 h-3.5 opacity-50" aria-hidden="true" />}
              {item.to && !isLast ? (
                <RouteLink
                  to={item.to}
                  className="hover:text-[var(--color-text)] transition-colors"
                >
                  {item.label}
                </RouteLink>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={isLast ? 'text-[var(--color-text)] font-medium' : ''}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
