// =============================================================================
// ChainProof - Label, Badge, Textarea, Select, Skeleton, Separator
// Bundled smaller UI components
// =============================================================================

import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

export const Label = React.forwardRef<
  HTMLLabelElement,
  React.LabelHTMLAttributes<HTMLLabelElement>
>(({ className, ...props }, ref) => (
  <label
    ref={ref}
    className={cn(
      'text-sm font-medium leading-none text-slate-300 peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
      className
    )}
    {...props}
  />
));
Label.displayName = 'Label';

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors',
  {
    variants: {
      variant: {
        default: 'border border-violet-500/20 bg-violet-500/10 text-violet-400',
        success: 'border border-emerald-500/20 bg-emerald-500/10 text-emerald-400',
        warning: 'border border-amber-500/20 bg-amber-500/10 text-amber-400',
        danger: 'border border-red-500/20 bg-red-500/10 text-red-400',
        muted: 'border border-slate-500/20 bg-slate-500/10 text-slate-400',
        info: 'border border-cyan-500/20 bg-cyan-500/10 text-cyan-400',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, ...props }, ref) => (
    <span ref={ref} className={cn(badgeVariants({ variant }), className)} {...props} />
  )
);
Badge.displayName = 'Badge';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, ...props }, ref) => (
    <div>
      <textarea
        ref={ref}
        className={cn(
          'flex min-h-[120px] w-full resize-none rounded-lg border bg-slate-900/50 px-4 py-3 text-sm text-white',
          'border-slate-700/50 placeholder:text-slate-500 transition-all duration-200 hover:border-slate-600',
          'focus:border-violet-500/50 focus:outline-none focus:ring-2 focus:ring-violet-500/10',
          'disabled:cursor-not-allowed disabled:opacity-50',
          error && 'border-red-500/50',
          className
        )}
        {...props}
      />
      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
    </div>
  )
);
Textarea.displayName = 'Textarea';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'children'> {
  options: SelectOption[];
  placeholder?: string;
  error?: string;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, options, placeholder, error, ...props }, ref) => (
    <div>
      <select
        ref={ref}
        className={cn(
          'flex h-11 w-full cursor-pointer appearance-none rounded-lg border bg-slate-900/50 px-4 py-2 text-sm text-white',
          'border-slate-700/50 transition-all duration-200 hover:border-slate-600',
          'focus:border-violet-500/50 focus:outline-none focus:ring-2 focus:ring-violet-500/10',
          'disabled:cursor-not-allowed disabled:opacity-50',
          error && 'border-red-500/50',
          className
        )}
        {...props}
      >
        {placeholder && (
          <option value="" className="bg-slate-900 text-slate-500">
            {placeholder}
          </option>
        )}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} className="bg-slate-900">
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
    </div>
  )
);
Select.displayName = 'Select';

export function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('animate-pulse rounded-lg bg-slate-800/50', className)} {...props} />;
}

export function Separator({
  className,
  orientation = 'horizontal',
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  orientation?: 'horizontal' | 'vertical';
}) {
  return (
    <div
      className={cn(
        'shrink-0 bg-slate-700/50',
        orientation === 'horizontal' ? 'h-[1px] w-full' : 'h-full w-[1px]',
        className
      )}
      {...props}
    />
  );
}
