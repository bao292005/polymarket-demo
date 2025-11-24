export type PositionRow = {
  market: string;
  avg: string;
  shares: string;
  buyPrice: string;
  cost: string;
  value: string;
  pnl: string;
  pnlClass: string; // tailwind class
};

export type TradeRow = {
  txHash?: string;
  txLink: string;
  market: string;
  outcome?: 'YES' | 'NO';
  type: string; // raw trade_type from DB
  amount: string; // formatted currency
  shares: string; // fixed decimals
  pricePerShare: string; // formatted price
  timestamp?: string;
};