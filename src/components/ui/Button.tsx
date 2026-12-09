import * as React from 'react';
import { cn } from '../../utils/cn';

export { cn };

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'secondary' | 'soft' | 'outline' | 'ghost' | 'icon';
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', type = 'button', ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-200 ease-out active:translate-y-[1.5px] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface-card disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none motion-reduce:transform-none',
          {
            'bg-accent-collar text-white hover:bg-accent-collar-hover min-h-11 px-5 py-2.5 border-2 border-white/25 shadow-[var(--shadow-clay-pill)]':
              variant === 'default',
            'bg-brand-teal text-brand-teal-on hover:bg-brand-teal-hover min-h-11 px-5 py-2.5 border-2 border-white/25 shadow-[var(--shadow-clay-blue)]':
              variant === 'secondary',
            'bg-surface-subtle text-ink-primary hover:bg-surface-hover border-2 border-rim min-h-11 px-4 py-2 shadow-[var(--shadow-clay-soft)]':
              variant === 'soft',
            'border-2 border-clay bg-surface-pure text-ink-primary hover:bg-surface-subtle hover:border-strong min-h-11 px-4 py-2 shadow-[var(--shadow-clay-soft)]':
              variant === 'outline',
            'text-ink-secondary hover:bg-surface-subtle hover:text-ink-primary min-h-11 px-4 py-2':
              variant === 'ghost',
            'h-11 w-11 p-0 bg-accent-collar text-white hover:bg-accent-collar-hover border-2 border-white/25 shadow-[var(--shadow-clay-pill)]':
              variant === 'icon',
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button };
