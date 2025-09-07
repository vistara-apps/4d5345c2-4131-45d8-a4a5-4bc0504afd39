export const NAVIGATION_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: 'Home' },
  { id: 'create', label: 'Create', icon: 'Plus' },
  { id: 'settings', label: 'Settings', icon: 'Settings2' },
  { id: 'remix', label: 'Remix', icon: 'Shuffle' },
  { id: 'verify', label: 'Verify', icon: 'Shield' },
  { id: 'track', label: 'Track', icon: 'TrendingUp' },
] as const;

export const PROPERTY_TYPES = [
  'residential',
  'commercial', 
  'industrial',
  'mixed'
] as const;

export const RISK_LEVELS = [
  'low',
  'medium', 
  'high'
] as const;

export const REMIX_OPPORTUNITY_TYPES = [
  'diversify',
  'consolidate',
  'rebalance', 
  'arbitrage'
] as const;

export const MOCK_PERFORMANCE_DATA = [
  { date: '2024-01', value: 45000, return: 0 },
  { date: '2024-02', value: 47200, return: 4.89 },
  { date: '2024-03', value: 49800, return: 10.67 },
  { date: '2024-04', value: 48900, return: 8.67 },
  { date: '2024-05', value: 52100, return: 15.78 },
  { date: '2024-06', value: 54300, return: 20.67 },
];

export const FRAME_ACTIONS = {
  VIEW_LISTINGS: 'view_listings',
  MY_PORTFOLIO: 'my_portfolio', 
  CONNECT_WALLET: 'connect_wallet',
  REFRESH_DATA: 'refresh_data',
  VIEW_OPPORTUNITIES: 'view_opportunities',
  VIEW_ASSET_DETAILS: 'view_asset_details',
} as const;
