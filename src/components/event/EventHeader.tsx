'use client';

import Link from "next/link";
import { useMarket, useUserPosition } from '@/hooks/useMarket';
import { useAccount } from 'wagmi';

interface EventHeaderProps {
  marketId: number;
  category: string;
  endsIn: string;
}

export default function EventHeader({
  marketId,
  category,
  endsIn,
}: EventHeaderProps) {
  const { market, isLoading } = useMarket(marketId);
  const { address } = useAccount();
  const { position } = useUserPosition(marketId, address);

  const calculatePositionValue = () => {
    if (!position || !market) return 0;
    // Simplified calculation - in reality would need current prices
    const totalShares = Number(position.yesShares) + Number(position.noShares);
    return totalShares / 1e6; // Assuming 6 decimals
  };
  if (isLoading) {
    return (
      <section className="rounded-xl border border-white/10 bg-white/5 p-4 animate-pulse">
        <div className="h-6 bg-white/10 rounded mb-4"></div>
        <div className="h-8 bg-white/10 rounded mb-2"></div>
        <div className="h-16 bg-white/10 rounded"></div>
      </section>
    );
  }

  return (
    <section className="rounded-xl border border-white/10 bg-white/5 p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 text-sm text-white/70">
          <Link href="/" className="hover:text-white">← Back</Link>
          <span className="text-white/30">/</span>
          <span className="text-white/90">{market?.question || 'Loading...'}</span>
        </div>
        {address && (
          <button className="rounded-md border border-white/10 bg-white/5 px-3 py-1 text-sm hover:bg-white/10">
            ${calculatePositionValue().toFixed(2)} USDC
          </button>
        )}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2 text-xs text-gray-300">
            <span className="rounded-md bg-white/10 px-2 py-1">{category}</span>
            <span className="ml-auto text-orange-300">
              {market?.resolved ? 'Resolved' : `Ends in ${endsIn}`}
            </span>
          </div>
          <h1 className="mt-2 text-2xl font-semibold">{market?.question || 'Loading...'}</h1>
          <p className="mt-2 text-sm text-white/70">
            This market resolves to "Yes" if the specified condition is met before the deadline. 
            The resolution will be determined by the market creator based on verifiable data sources.
            {market?.resolved && (
              <span className={`ml-2 font-semibold ${market.resolvedYes ? 'text-emerald-400' : 'text-rose-400'}`}>
                Resolved: {market.resolvedYes ? 'YES' : 'NO'}
              </span>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}