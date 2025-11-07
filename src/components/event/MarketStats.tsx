'use client';

import { useMarketStats } from '@/hooks/useMarket';

interface MarketStatsProps {
  marketId: number;
}

export default function MarketStats({ marketId }: MarketStatsProps) {
  const { volume24h, change24h, openInterest, spread, isLoading } = useMarketStats(marketId);

  if (isLoading) {
    return (
      <section className="rounded-xl border border-white/10 bg-white/5 p-4">
        <h2 className="text-sm font-medium">Market Stats</h2>
        <div className="mt-3 space-y-2 text-sm">
          <div className="flex justify-between"><span className="text-white/60">24h Volume</span><span className="animate-pulse bg-white/20 h-4 w-16 rounded"></span></div>
          <div className="flex justify-between"><span className="text-white/60">24h Change</span><span className="animate-pulse bg-white/20 h-4 w-12 rounded"></span></div>
          <div className="flex justify-between"><span className="text-white/60">Open Interest</span><span className="animate-pulse bg-white/20 h-4 w-20 rounded"></span></div>
          <div className="flex justify-between"><span className="text-white/60">Spread</span><span className="animate-pulse bg-white/20 h-4 w-10 rounded"></span></div>
        </div>
      </section>
    );
  }

  return (
    <section className="rounded-xl border border-white/10 bg-white/5 p-4">
      <h2 className="text-sm font-medium">Market Stats</h2>
      <div className="mt-3 space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-white/60">24h Volume</span>
          <span>${volume24h.toLocaleString()}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-white/60">24h Change</span>
          <span className={change24h >= 0 ? "text-emerald-400" : "text-red-400"}>
            {change24h >= 0 ? '+' : ''}{change24h.toFixed(1)}%
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-white/60">Open Interest</span>
          <span>${openInterest.toLocaleString()}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-white/60">Spread</span>
          <span>{(spread * 100).toFixed(1)}%</span>
        </div>
      </div>
    </section>
  );
}