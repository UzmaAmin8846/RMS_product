import { cn } from '@/lib/format';

export const Spinner = ({ className }: { className?: string }) => (
  <span
    role="status"
    aria-label="Loading"
    className={cn(
      'inline-block h-6 w-6 animate-spin rounded-full border-2 border-pink-soft border-t-transparent',
      className,
    )}
  />
);

export const PageLoader = () => (
  <div className="flex min-h-[60vh] items-center justify-center" aria-live="polite">
    <Spinner className="h-10 w-10" />
  </div>
);
