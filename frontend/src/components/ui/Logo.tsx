import { Link } from 'react-router-dom';
import { cn } from '@/lib/format';

interface LogoProps {
  /** Use light text for dark backgrounds (e.g. footer). */
  light?: boolean;
  className?: string;
}

export const Logo = ({ light, className }: LogoProps) => (
  <Link to="/" className={cn('group inline-flex items-center gap-2.5', className)} aria-label="RMS — Road Management System home">
    <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden>
      <rect width="40" height="40" rx="10" fill="#0B1F3A" />
      <circle cx="20" cy="12" r="3.6" fill="#F9A8D4" />
      <circle cx="20" cy="20" r="3.6" fill="#FDF2F8" />
      <circle cx="20" cy="28" r="3.6" fill="#F9A8D4" opacity="0.5" />
    </svg>
    <span className="flex flex-col leading-none">
      <span className={cn('font-display text-lg font-extrabold tracking-tight', light ? 'text-white' : 'text-navy')}>
        RMS
      </span>
      <span className={cn('text-[10px] font-medium uppercase tracking-wider', light ? 'text-pink-soft' : 'text-slate-500')}>
        Road Management
      </span>
    </span>
  </Link>
);
