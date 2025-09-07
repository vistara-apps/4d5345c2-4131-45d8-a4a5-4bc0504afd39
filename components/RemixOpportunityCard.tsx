'use client';

import { TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react';
import { RemixOpportunity } from '@/lib/types';
import { formatPercentage, getRiskColor } from '@/lib/utils';

interface RemixOpportunityCardProps {
  opportunity: RemixOpportunity;
  onLearnMore?: () => void;
  onDismiss?: () => void;
}

export function RemixOpportunityCard({ 
  opportunity, 
  onLearnMore, 
  onDismiss 
}: RemixOpportunityCardProps) {
  const getTypeIcon = () => {
    switch (opportunity.type) {
      case 'diversify':
        return <TrendingUp size={20} className="text-blue-glow" />;
      case 'rebalance':
        return <CheckCircle size={20} className="text-green-400" />;
      case 'arbitrage':
        return <AlertTriangle size={20} className="text-yellow-400" />;
      default:
        return <TrendingUp size={20} className="text-blue-glow" />;
    }
  };

  return (
    <div className="glass-card p-6 hover:bg-opacity-15 transition-all duration-200">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          {getTypeIcon()}
          <div>
            <h3 className="text-white font-semibold">{opportunity.title}</h3>
            <span className="text-xs px-2 py-1 rounded-full bg-navy-light text-gray-300 capitalize">
              {opportunity.type}
            </span>
          </div>
        </div>
        <div className="text-right">
          <p className="text-green-400 font-semibold">
            +{formatPercentage(opportunity.potentialReturn)}
          </p>
          <p className={`text-xs ${getRiskColor(opportunity.riskLevel)}`}>
            {opportunity.riskLevel} risk
          </p>
        </div>
      </div>

      <p className="text-gray-300 text-sm mb-4">{opportunity.description}</p>

      <div className="space-y-2 mb-4">
        <p className="text-gray-400 text-xs font-medium">Suggested Actions:</p>
        <ul className="space-y-1">
          {opportunity.suggestedActions.slice(0, 2).map((action, index) => (
            <li key={index} className="text-gray-300 text-xs flex items-start gap-2">
              <span className="text-blue-glow">•</span>
              <span>{action}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex gap-2">
        <button 
          onClick={onLearnMore}
          className="btn-primary flex-1 text-sm py-2"
        >
          Learn More
        </button>
        <button 
          onClick={onDismiss}
          className="btn-secondary px-4 text-sm py-2"
        >
          Dismiss
        </button>
      </div>
    </div>
  );
}
