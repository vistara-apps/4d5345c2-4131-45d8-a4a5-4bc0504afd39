'use client';

import { TrendingUp, TrendingDown } from 'lucide-react';
import { formatCurrency, formatPercentage } from '@/lib/utils';

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: number;
  subtitle?: string;
  icon?: React.ReactNode;
  className?: string;
}

export function MetricCard({ 
  title, 
  value, 
  change, 
  subtitle, 
  icon,
  className = '' 
}: MetricCardProps) {
  const isPositive = change !== undefined && change >= 0;
  const displayValue = typeof value === 'number' ? formatCurrency(value) : value;

  return (
    <div className={`metric-card ${className}`}>
      <div className="flex items-start justify-between mb-2">
        <h3 className="text-gray-400 text-sm font-medium">{title}</h3>
        {icon && <div className="text-blue-glow">{icon}</div>}
      </div>
      
      <div className="space-y-1">
        <p className="text-2xl font-semibold text-white">{displayValue}</p>
        
        {change !== undefined && (
          <div className="flex items-center gap-1">
            {isPositive ? (
              <TrendingUp size={16} className="text-green-400" />
            ) : (
              <TrendingDown size={16} className="text-red-400" />
            )}
            <span className={`text-sm font-medium ${
              isPositive ? 'text-green-400' : 'text-red-400'
            }`}>
              {formatPercentage(change)}
            </span>
          </div>
        )}
        
        {subtitle && (
          <p className="text-gray-400 text-xs">{subtitle}</p>
        )}
      </div>
    </div>
  );
}
