import type { ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router';
import { cn } from '@/lib/cn';

type ButtonProps = LinkProps & {
  children: ReactNode;
  variant?: 'solid' | 'outline';
  className?: string;
};

export function Button({ children, variant = 'outline', className, ...props }: ButtonProps) {
  return (
    <Link
      {...props}
      className={cn(
        'inline-flex items-center gap-2 rounded-full px-5 py-3 text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors duration-300',
        variant === 'solid'
          ? 'bg-blue text-chalk hover:bg-ink'
          : 'border border-blue/40 text-blue hover:bg-blue hover:text-chalk',
        className,
      )}
    >
      {children}
    </Link>
  );
}
