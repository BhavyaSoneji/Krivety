import type { ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router';
import { cn } from '@/lib/cn';

type ButtonProps = LinkProps & {
  children: ReactNode;
  variant?: 'solid' | 'outline' | 'light';
  className?: string;
};

export function Button({ children, variant = 'outline', className, ...props }: ButtonProps) {
  return (
    <Link
      {...props}
      className={cn(
        'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-3 text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors duration-300',
        variant === 'solid' && 'bg-blue text-chalk hover:bg-ink',
        variant === 'outline' && 'border border-blue/45 text-blue hover:border-blue hover:bg-blue hover:text-chalk',
        variant === 'light' && 'border border-chalk/55 text-chalk hover:border-chalk hover:bg-chalk hover:text-ink',
        className,
      )}
    >
      {children}
    </Link>
  );
}
