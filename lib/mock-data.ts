import { RealEstateListing, TokenHolding, RemixOpportunity, PortfolioAnalytics } from './types';

export const mockListings: RealEstateListing[] = [
  {
    listingId: '1',
    contractAddress: '0x1234567890abcdef1234567890abcdef12345678',
    propertyName: 'Manhattan Luxury Apartments',
    location: 'New York, NY',
    tokenPrice: 1000,
    minimumInvestment: 5000,
    description: 'Premium residential complex in the heart of Manhattan with high rental yields.',
    imageUrl: '/api/placeholder/400/300',
    totalTokens: 10000,
    availableTokens: 3500,
    expectedYield: 8.5,
    propertyType: 'residential',
  },
  {
    listingId: '2',
    contractAddress: '0xabcdef1234567890abcdef1234567890abcdef12',
    propertyName: 'Silicon Valley Office Complex',
    location: 'San Jose, CA',
    tokenPrice: 2500,
    minimumInvestment: 10000,
    description: 'Modern office space leased to tech companies with long-term contracts.',
    imageUrl: '/api/placeholder/400/300',
    totalTokens: 8000,
    availableTokens: 1200,
    expectedYield: 12.3,
    propertyType: 'commercial',
  },
  {
    listingId: '3',
    contractAddress: '0x567890abcdef1234567890abcdef1234567890ab',
    propertyName: 'Miami Beach Resort',
    location: 'Miami, FL',
    tokenPrice: 750,
    minimumInvestment: 2500,
    description: 'Beachfront resort property with seasonal rental income and appreciation potential.',
    imageUrl: '/api/placeholder/400/300',
    totalTokens: 15000,
    availableTokens: 8900,
    expectedYield: 6.8,
    propertyType: 'mixed',
  },
];

export const mockHoldings: TokenHolding[] = [
  {
    tokenId: 'TKN001',
    contractAddress: '0x1234567890abcdef1234567890abcdef12345678',
    quantity: 25,
    purchasePrice: 1000,
    purchaseDate: '2024-01-15',
    currentValue: 27500,
    propertyName: 'Manhattan Luxury Apartments',
    location: 'New York, NY',
    imageUrl: '/api/placeholder/300/200',
  },
  {
    tokenId: 'TKN002',
    contractAddress: '0xabcdef1234567890abcdef1234567890abcdef12',
    quantity: 8,
    purchasePrice: 2500,
    purchaseDate: '2024-02-20',
    currentValue: 21600,
    propertyName: 'Silicon Valley Office Complex',
    location: 'San Jose, CA',
    imageUrl: '/api/placeholder/300/200',
  },
  {
    tokenId: 'TKN003',
    contractAddress: '0x567890abcdef1234567890abcdef1234567890ab',
    quantity: 40,
    purchasePrice: 750,
    purchaseDate: '2024-03-10',
    currentValue: 32000,
    propertyName: 'Miami Beach Resort',
    location: 'Miami, FL',
    imageUrl: '/api/placeholder/300/200',
  },
];

export const mockRemixOpportunities: RemixOpportunity[] = [
  {
    id: '1',
    type: 'diversify',
    title: 'Geographic Diversification',
    description: 'Consider adding European real estate tokens to reduce regional risk concentration.',
    potentialReturn: 15.2,
    riskLevel: 'medium',
    suggestedActions: [
      'Allocate 20% to European markets',
      'Focus on stable economies like Germany and Netherlands',
      'Consider REIT tokens for instant diversification'
    ],
    relatedAssets: ['EUR-REIT-001', 'GER-RES-045'],
  },
  {
    id: '2',
    type: 'rebalance',
    title: 'Sector Rebalancing',
    description: 'Your portfolio is heavily weighted toward residential. Consider commercial exposure.',
    potentialReturn: 8.7,
    riskLevel: 'low',
    suggestedActions: [
      'Reduce residential exposure by 15%',
      'Increase commercial real estate allocation',
      'Target office buildings in growing tech hubs'
    ],
    relatedAssets: ['COM-OFF-123', 'TECH-HUB-456'],
  },
  {
    id: '3',
    type: 'arbitrage',
    title: 'Cross-Platform Arbitrage',
    description: 'Price discrepancy detected for similar properties across different tokenization platforms.',
    potentialReturn: 12.4,
    riskLevel: 'high',
    suggestedActions: [
      'Sell overvalued tokens on Platform A',
      'Buy undervalued equivalent on Platform B',
      'Monitor for price convergence'
    ],
    relatedAssets: ['ARB-OPP-789'],
  },
];

export const mockPortfolioAnalytics: PortfolioAnalytics = {
  totalValue: 81100,
  totalReturn: 6100,
  totalReturnPercentage: 8.13,
  diversificationScore: 75,
  riskScore: 65,
  monthlyYield: 2.4,
  performanceHistory: [
    { date: '2024-01', value: 75000, return: 0 },
    { date: '2024-02', value: 76800, return: 2.4 },
    { date: '2024-03', value: 78200, return: 4.27 },
    { date: '2024-04', value: 77500, return: 3.33 },
    { date: '2024-05', value: 79800, return: 6.4 },
    { date: '2024-06', value: 81100, return: 8.13 },
  ],
};
