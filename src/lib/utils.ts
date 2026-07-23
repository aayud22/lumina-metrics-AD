import React from 'react';
import { twMerge } from 'tailwind-merge';
import { type ClassValue, clsx } from 'clsx';
import { History, UserPlus, ShieldAlert, Key, UserX } from 'lucide-react';

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export const getStatusBadgeVariant = (
  status: string
): 'default' | 'secondary' | 'destructive' | 'outline' => {
  switch (status) {
    case 'completed':
      return 'secondary';
    case 'in-progress':
      return 'default';
    case 'pending':
    default:
      return 'outline';
  }
};

export const getStatusLabel = (status: string) => {
  return status
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

export const generateId = (prefix: string) =>
  `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

export const getStatusColor = (status: string) => {
  switch (status) {
    case 'Online': return 'bg-emerald-500';
    case 'Away': return 'bg-amber-500';
    case 'Offline': return 'bg-muted-foreground';
    default: return 'bg-muted-foreground';
  }
};

export const getActivityIcon = (type: string) => {
  switch (type) {
    case 'user_added':
      return React.createElement(UserPlus, { className: "w-4 h-4 text-indigo-400" });
    case 'permissions_updated':
      return React.createElement(ShieldAlert, { className: "w-4 h-4 text-cyan-400" });
    case 'security_rotated':
      return React.createElement(Key, { className: "w-4 h-4 text-muted-foreground" });
    case 'account_deactivated':
      return React.createElement(UserX, { className: "w-4 h-4 text-rose-400" });
    default:
      return React.createElement(History, { className: "w-4 h-4 text-muted-foreground" });
  }
};

export const getIconBg = (type: string) => {
  switch (type) {
    case 'user_added': return 'bg-indigo-500/10 border-indigo-500/20';
    case 'permissions_updated': return 'bg-cyan-500/10 border-cyan-500/20';
    case 'security_rotated': return 'bg-muted border-border';
    case 'account_deactivated': return 'bg-rose-500/10 border-rose-500/20';
    default: return 'bg-white/5 border-white/10';
  }
};
