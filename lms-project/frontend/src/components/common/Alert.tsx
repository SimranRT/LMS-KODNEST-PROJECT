import React from 'react';
import { AlertCircle, CheckCircle, Info, XCircle } from 'lucide-react';
import { cn } from '@/lms-project/frontend/src/lib/utils';

interface AlertProps {
  variant?: 'info' | 'success' | 'warning' | 'error';
  message: string;
  className?: string;
}

export const Alert: React.FC<AlertProps> = ({ variant = 'info', message, className }) => {
  const variants = {
    info: 'bg-blue-500/10 border-blue-500/20 text-blue-500',
    success: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500',
    warning: 'bg-amber-500/10 border-amber-500/20 text-amber-500',
    error: 'bg-red-500/10 border-red-500/20 text-red-500',
  };

  const icons = {
    info: Info,
    success: CheckCircle,
    warning: AlertCircle,
    error: XCircle,
  };

  const Icon = icons[variant];

  return (
    <div
      className={cn(
        'flex items-center gap-3 px-4 py-3 rounded-xl border text-sm font-medium',
        variants[variant],
        className
      )}
    >
      <Icon className="w-5 h-5 flex-shrink-0" />
      <p>{message}</p>
    </div>
  );
};
