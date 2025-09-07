import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatPercentage(value: number): string {
  return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`;
}

export function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

export function truncateAddress(address: string): string {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export function calculatePortfolioMetrics(holdings: any[]) {
  const totalValue = holdings.reduce((sum, holding) => sum + holding.currentValue, 0);
  const totalCost = holdings.reduce((sum, holding) => sum + (holding.purchasePrice * holding.quantity), 0);
  const totalReturn = totalValue - totalCost;
  const totalReturnPercentage = totalCost > 0 ? (totalReturn / totalCost) * 100 : 0;
  
  return {
    totalValue,
    totalReturn,
    totalReturnPercentage,
    diversificationScore: Math.min(holdings.length * 10, 100),
    riskScore: 65, // Mock calculation
    monthlyYield: 2.4, // Mock yield
  };
}

export function getRiskColor(risk: 'low' | 'medium' | 'high'): string {
  switch (risk) {
    case 'low':
      return 'text-green-400';
    case 'medium':
      return 'text-yellow-400';
    case 'high':
      return 'text-red-400';
    default:
      return 'text-gray-400';
  }
}

export function getPropertyTypeColor(type: string): string {
  switch (type) {
    case 'residential':
      return 'bg-blue-500';
    case 'commercial':
      return 'bg-green-500';
    case 'industrial':
      return 'bg-orange-500';
    case 'mixed':
      return 'bg-purple-500';
    default:
      return 'bg-gray-500';
  }
}
