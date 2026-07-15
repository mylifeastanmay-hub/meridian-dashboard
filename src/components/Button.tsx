import { Loader2 } from 'lucide-react';
import type { ReactNode } from 'react';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  disabled?: boolean;
  icon?: ReactNode;
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}

const variantClasses: Record<string, string> = {
  primary: 'bg-[var(--color-brand-blue)] text-white hover:opacity-90',
  secondary: 'bg-[var(--bg-surface)] text-[var(--text-base)] border border-[var(--border-base)] hover:bg-[var(--widget-header)]',
  danger: 'bg-[var(--color-alert-red)] text-white hover:opacity-90',
  ghost: 'bg-transparent text-[var(--text-muted)] hover:bg-[var(--widget-header)] hover:text-[var(--text-bright)]',
};

const sizeClasses: Record<string, string> = {
  sm: 'px-2.5 py-1 text-xs gap-1',
  md: 'px-3.5 py-1.5 text-sm gap-1.5',
  lg: 'px-5 py-2.5 text-base gap-2',
};

export function Button({ variant = 'primary', size = 'md', isLoading, disabled, icon, children, onClick, className = '' }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`inline-flex items-center justify-center font-medium rounded-lg transition-all duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
    >
      {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : icon}
      {children}
    </button>
  );
}
