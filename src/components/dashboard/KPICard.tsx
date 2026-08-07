import React from 'react';
import {
  Users,
  UserX,
  Wallet,
  TrendingUp,
  TrendingDown,
  CircleDollarSign,
  Clock,
  Target,
  MousePointerClick,
} from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string | number;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  icon?: string;
  children?: React.ReactNode;
}

const getIcon = (name?: string) => {
  switch (name) {
    case 'wallet':
      return <Wallet className="w-5 h-5 text-primary" />;
    case 'users':
      return <Users className="w-5 h-5 text-primary" />;
    case 'churn':
      return <UserX className="w-5 h-5 text-primary" />;
    case 'subscription':
      return <CircleDollarSign className="w-5 h-5 text-primary" />;
    case 'clock':
      return <Clock className="w-5 h-5 text-primary" />;
    case 'target':
      return <Target className="w-5 h-5 text-primary" />;
    case 'bounce':
      return <MousePointerClick className="w-5 h-5 text-primary" />;
    default:
      return <Wallet className="w-5 h-5 text-primary" />;
  }
};

export const KPICard = ({
  title,
  value,
  trend,
  icon,
  children,
}: KPICardProps) => {
  return (
    <div className="p-5 lg:p-6 bg-card text-card-foreground rounded-2xl shadow-sm border border-border transition-all flex flex-col h-full">
      <div className="flex justify-between items-start mb-6">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          {getIcon(icon)}
        </div>
        {trend && (
          <div
            className={`flex items-center gap-1 text-2xs font-semibold px-2 py-1 rounded-full ${trend.isPositive ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-destructive/10 text-destructive'}`}
          >
            {trend.isPositive ? (
              <TrendingUp className="w-3 h-3" />
            ) : (
              <TrendingDown className="w-3 h-3" />
            )}
            {trend.isPositive ? '+' : '-'}
            {Math.abs(trend.value)}%
          </div>
        )}
      </div>
      <div className="flex flex-col gap-1 flex-1">
        <h3 className="text-2xs font-semibold text-muted-foreground uppercase tracking-widest">
          {title}
        </h3>
        <span className="text-2xl md:text-3xl font-bold tracking-tight">
          {value}
        </span>
      </div>
      {children && <div className="mt-auto">{children}</div>}
    </div>
  );
};
