import type { FinishOption } from '@/data/catalog';
import { cn } from '@/lib/cn';

export function FinishSwatch({ option, className }: { option: FinishOption; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'relative inline-flex shrink-0 overflow-hidden rounded-full border',
        option.imageAvailable
          ? 'border-ink/15 bg-porcelain'
          : 'border-dashed border-ink/40 bg-porcelain',
        className ?? 'h-5 w-5',
      )}
    >
      {option.imageAvailable ? (
        <img src={option.thumb} alt="" loading="lazy" className="h-full w-full scale-[1.5] object-cover" />
      ) : (
        <span className="finish-missing block h-full w-full" />
      )}
    </span>
  );
}
