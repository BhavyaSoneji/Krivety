import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn('eyebrow-text inline-flex items-center gap-3', className)}>
      <span aria-hidden="true" className="inline-block h-px w-6 shrink-0 bg-blue" />
      {children}
    </p>
  );
}
