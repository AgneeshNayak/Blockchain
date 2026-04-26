// =============================================================================
// ChainProof - Button Component (shadcn/ui style)
// =============================================================================

import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer active:scale-[0.98]',
  {
    variants: {
      variant: {
        default:
          'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 hover:from-violet-500 hover:to-indigo-500',
        destructive:
          'bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-lg shadow-red-500/25 hover:shadow-red-500/40 hover:from-red-500 hover:to-rose-500',
        outline:
          'border border-slate-700 bg-transparent text-slate-300 hover:bg-slate-800 hover:text-white hover:border-slate-600',
        secondary:
          'border border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700',
        ghost:
          'text-slate-400 hover:bg-slate-800 hover:text-white',
        link:
          'text-violet-400 underline-offset-4 hover:text-violet-300 hover:underline',
        success:
          'bg-gradient-to-r from-emerald-600 to-green-600 text-white shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40',
      },
      size: {
        default: 'h-10 px-5 py-2',
        sm: 'h-8 rounded-md px-3 text-xs',
        lg: 'h-12 rounded-xl px-8 text-base',
        xl: 'h-14 rounded-xl px-10 text-lg',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  isLoading?: boolean;
}

interface ButtonChildProps {
  className?: string;
  children?: React.ReactNode;
  'aria-disabled'?: boolean;
}

function LoadingSpinner() {
  return (
    <svg
      className="h-4 w-4 animate-spin"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  );
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, isLoading = false, asChild = false, children, disabled, ...props }, ref) => {
    const disabledState = disabled || isLoading;
    const classes = cn(
      buttonVariants({ variant, size }),
      disabledState && asChild && 'pointer-events-none opacity-50',
      className
    );

    if (asChild) {
      if (!React.isValidElement(children)) {
        throw new Error('Button with asChild expects a single React element child.');
      }

      const child = React.Children.only(children) as React.ReactElement<ButtonChildProps>;

      return React.cloneElement(
        child,
        {
          className: cn(classes, child.props.className),
          'aria-disabled': disabledState || undefined,
        },
        <>
          {isLoading && <LoadingSpinner />}
          {child.props.children}
        </>
      );
    }

    return (
      <button className={classes} ref={ref} disabled={disabledState} {...props}>
        {isLoading && <LoadingSpinner />}
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
