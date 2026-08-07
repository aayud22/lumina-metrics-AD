import { ReactNode } from 'react';
import { LucideIcon, AlertTriangle } from 'lucide-react';
import { Button } from './Button';

export interface ErrorStateProps {
  title?: string;
  description?: string;
  icon?: LucideIcon;
  onRetry?: () => void;
  className?: string;
}

export const ErrorState = ({
  title = 'Something went wrong',
  description = 'We could not load this data. Please try again.',
  icon: Icon = AlertTriangle,
  onRetry,
  className = '',
}: ErrorStateProps) => {
  const retryContent: ReactNode = onRetry ? (
    <Button variant="outline" size="sm" onClick={onRetry}>
      Try again
    </Button>
  ) : null;

  return (
    <div
      className={`flex flex-col items-center justify-center p-8 text-center animate-in fade-in zoom-in duration-300 ${className}`}
    >
      <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center mb-4">
        <Icon className="w-6 h-6 text-destructive" />
      </div>
      <h3 className="font-semibold text-foreground text-base tracking-tight mb-1">
        {title}
      </h3>
      <p className="text-sm text-muted-foreground max-w-sm mb-4 leading-relaxed">
        {description}
      </p>
      {retryContent}
    </div>
  );
};
