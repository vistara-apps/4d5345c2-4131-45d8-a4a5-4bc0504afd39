'use client';

import { useState, useEffect } from 'react';
import { Wallet, TrendingUp, PieChart, Target } from 'lucide-react';
import { MetricCard } from './MetricCard';
import { AssetListItem } from './AssetListItem';
import { PerformanceChart } from './PerformanceChart';
import { RemixOpportunityCard } from './RemixOpportunityCard';
import { mockHoldings, mockPortfolioAnalytics, mockRemixOpportunities } from '@/lib/mock-data';
import { calculatePortfolioMetrics } from '@/lib/utils';
import { useMiniKit } from '@coinbase/onchainkit/minikit';

export function Dashboard() {
  const { setFrameReady } = useMiniKit();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setFrameReady();
    // Simulate loading
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, [setFrameReady]);

  const portfolioMetrics = calculatePortfolioMetrics(mockHoldings);

  if (isLoading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-24 bg-navy-medium rounded-lg" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="h-80 bg-navy-medium rounded-lg" />
          <div className="h-80 bg-navy-medium rounded-lg" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-white mb-2">Portfolio Dashboard</h1>
          <p className="text-gray-400">Track your tokenized real estate investments</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-bright to-blue-glow flex items-center justify-center animate-pulse-glow">
            <span className="text-white font-bold text-lg">TRN</span>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total Portfolio Value"
          value={portfolioMetrics.totalValue}
          change={portfolioMetrics.totalReturnPercentage}
          icon={<Wallet size={20} />}
        />
        <MetricCard
          title="Total Return"
          value={portfolioMetrics.totalReturn}
          change={portfolioMetrics.totalReturnPercentage}
          icon={<TrendingUp size={20} />}
        />
        <MetricCard
          title="Diversification Score"
          value={`${portfolioMetrics.diversificationScore}/100`}
          subtitle="Well diversified"
          icon={<PieChart size={20} />}
        />
        <MetricCard
          title="Monthly Yield"
          value={`${portfolioMetrics.monthlyYield}%`}
          change={0.3}
          icon={<Target size={20} />}
        />
      </div>

      {/* Charts and Holdings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Chart */}
        <PerformanceChart data={mockPortfolioAnalytics.performanceHistory} />

        {/* Holdings List */}
        <div className="glass-card p-6">
          <h3 className="text-white font-semibold text-lg mb-4">Your Holdings</h3>
          <div className="space-y-3">
            {mockHoldings.map((holding) => (
              <AssetListItem
                key={holding.tokenId}
                asset={holding}
                onClick={() => console.log('View asset details:', holding.tokenId)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Remix Opportunities */}
      <div>
        <h2 className="text-2xl font-semibold text-white mb-4">Remix Opportunities</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockRemixOpportunities.map((opportunity) => (
            <RemixOpportunityCard
              key={opportunity.id}
              opportunity={opportunity}
              onLearnMore={() => console.log('Learn more:', opportunity.id)}
              onDismiss={() => console.log('Dismiss:', opportunity.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
