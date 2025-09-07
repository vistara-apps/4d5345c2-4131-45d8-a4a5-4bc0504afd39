'use client';

import { MapPin, TrendingUp } from 'lucide-react';
import { TokenHolding } from '@/lib/types';
import { formatCurrency, formatPercentage } from '@/lib/utils';

interface AssetListItemProps {
  asset: TokenHolding;
  onClick?: () => void;
}

export function AssetListItem({ asset, onClick }: AssetListItemProps) {
  const totalCost = asset.purchasePrice * asset.quantity;
  const currentValue = asset.currentValue;
  const returnAmount = currentValue - totalCost;
  const returnPercentage = (returnAmount / totalCost) * 100;
  const isPositive = returnAmount >= 0;

  return (
    <div 
      className="glass-card p-4 hover:bg-opacity-15 transition-all duration-200 cursor-pointer"
      onClick={onClick}
    >
      <div className="flex items-start gap-4">
        {/* Property Image */}
        <div className="w-16 h-16 rounded-lg bg-navy-light flex-shrink-0 overflow-hidden">
          <div className="w-full h-full bg-gradient-to-br from-blue-bright to-blue-glow opacity-20" />
        </div>

        {/* Property Details */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="text-white font-medium truncate">{asset.propertyName}</h3>
              <div className="flex items-center gap-1 text-gray-400 text-sm">
                <MapPin size={12} />
                <span>{asset.location}</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-white font-semibold">{formatCurrency(currentValue)}</p>
              <div className="flex items-center gap-1">
                <TrendingUp size={12} className={isPositive ? 'text-green-400' : 'text-red-400'} />
                <span className={`text-sm ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                  {formatPercentage(returnPercentage)}
                </span>
              </div>
            </div>
          </div>

          {/* Token Details */}
          <div className="flex items-center justify-between text-sm text-gray-400">
            <span>{asset.quantity} tokens</span>
            <span>Avg: {formatCurrency(asset.purchasePrice)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
