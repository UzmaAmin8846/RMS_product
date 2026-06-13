import { ButtonHTMLAttributes, forwardRef } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/format';

type Variant = 'primary' | 'accent' | 'outline' | 'ghost';

const variantClass: Record<Variant, string> = {
  primary: 'btn-primary',
  accent: 'btn-accent',
  outline: 'btn-outline',
  ghost: 'btn-ghost',
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', loading, className, children, disabled, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(variantClass[variant], className)}
      disabled={disabled || loading}
      aria-busy={loading}
      {...props}
    >
      {loading && (
        <span
          className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
          aria-hidden
        />
      )}
      {children}
    </button>
  ),
);
Button.displayName = 'Button';

interface ButtonLinkProps {
  to: string;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
  download?: boolean;
}

export const ButtonLink = ({ to, variant = 'primary', className, children, ariaLabel, download }: ButtonLinkProps) => {
  const external = /^https?:\/\//.test(to);
  if (external || download) {
    return (
      <a
        href={to}
        className={cn(variantClass[variant], className)}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        aria-label={ariaLabel}
        download={download ? '' : undefined}
      >
        {children}
      </a>
    );
  }
  return (
    <Link to={to} className={cn(variantClass[variant], className)} aria-label={ariaLabel}>
      {children}
    </Link>
  );
};
