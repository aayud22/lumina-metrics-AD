export const formatCurrency = (amount: number): string => {
  const isNegative = amount < 0;
  const absoluteAmount = Math.abs(amount);
  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(absoluteAmount);
  
  return isNegative ? `-${formatted}` : formatted;
};

export const formatCompactNumber = (num: number): string => {
  if (num >= 1000000) {
    return (num / 1000000).toString().replace(/\.0$/, '') + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toString().replace(/\.0$/, '') + 'K';
  }
  return num.toString();
};

export const formatNumberWithCommas = (num: number): string => {
  return new Intl.NumberFormat('en-US').format(num);
};

export const calculateUsagePercentage = (used: number, limit: number): number => {
  if (limit === 0) return 0;
  const percentage = Math.round((used / limit) * 100);
  return Math.min(percentage, 100);
};

export const formatCardExpiry = (month: number, year: number): string => {
  const mm = month.toString().padStart(2, '0');
  const yy = year.toString().slice(-2);
  return `${mm}/${yy}`;
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

export const formatFullDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
};
