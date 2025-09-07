// User data model
export interface User {
  userFid: string;
  walletAddress: string;
  tokenHoldings: TokenHolding[];
  preferences: UserPreferences;
}

export interface UserPreferences {
  notifications: boolean;
  preferredRegions: string[];
  riskTolerance: 'low' | 'medium' | 'high';
}

// Token holding data model
export interface TokenHolding {
  tokenId: string;
  contractAddress: string;
  quantity: number;
  purchasePrice: number;
  purchaseDate: string;
  currentValue: number;
  propertyName: string;
  location: string;
  imageUrl?: string;
}

// Real estate listing data model
export interface RealEstateListing {
  listingId: string;
  contractAddress: string;
  propertyName: string;
  location: string;
  tokenPrice: number;
  minimumInvestment: number;
  description: string;
  imageUrl: string;
  totalTokens: number;
  availableTokens: number;
  expectedYield: number;
  propertyType: 'residential' | 'commercial' | 'industrial' | 'mixed';
}

// Remix opportunity data model
export interface RemixOpportunity {
  id: string;
  type: 'diversify' | 'consolidate' | 'rebalance' | 'arbitrage';
  title: string;
  description: string;
  potentialReturn: number;
  riskLevel: 'low' | 'medium' | 'high';
  suggestedActions: string[];
  relatedAssets: string[];
}

// Portfolio analytics
export interface PortfolioAnalytics {
  totalValue: number;
  totalReturn: number;
  totalReturnPercentage: number;
  diversificationScore: number;
  riskScore: number;
  monthlyYield: number;
  performanceHistory: PerformanceDataPoint[];
}

export interface PerformanceDataPoint {
  date: string;
  value: number;
  return: number;
}

// Beneficial ownership data
export interface BeneficialOwnership {
  contractAddress: string;
  owners: OwnershipData[];
  totalSupply: number;
  lastUpdated: string;
}

export interface OwnershipData {
  address: string;
  percentage: number;
  tokenCount: number;
  isKnownEntity: boolean;
  entityName?: string;
}
