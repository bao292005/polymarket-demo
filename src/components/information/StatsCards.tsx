type StatsProps = {
  totalValue: number;
  totalPnl: number;
  openMarkets: number;
};

export default function StatsCards({ totalValue, totalPnl, openMarkets }: StatsProps) {
  const fmtCurrency = (n: number) => `$${n.toLocaleString(undefined, { maximumFractionDigits: 2, minimumFractionDigits: 2 })}`;
  const pnlPositive = totalPnl >= 0;
  const pnlClass = pnlPositive ? 'text-emerald-400' : 'text-red-400';
  const pnlBadgeClass = pnlPositive ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400';

  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <div className="rounded-xl border border-white/10 bg-white/5 p-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs text-white/60">Total Portfolio Value</div>
            <div className="mt-1 text-2xl font-semibold">{fmtCurrency(totalValue)}</div>
          </div>
          <span className={`rounded-lg px-2 py-1 text-xs ${pnlBadgeClass}`}>{pnlPositive ? '+ ' : '- '} {fmtCurrency(Math.abs(totalPnl))}</span>
        </div>
      </div>
      <div className="rounded-xl border border-white/10 bg-white/5 p-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs text-white/60">Total PnL</div>
            <div className={`mt-1 text-2xl font-semibold ${pnlClass}`}>{pnlPositive ? '+' : '-'}{fmtCurrency(Math.abs(totalPnl))}</div>
          </div>
          <span className="rounded-lg bg-white/10 px-2 py-1 text-xs text-white/70">Unrealized</span>
        </div>
      </div>
      <div className="rounded-xl border border-white/10 bg-white/5 p-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs text-white/60">Open Markets</div>
            <div className="mt-1 text-2xl font-semibold">{openMarkets}</div>
          </div>
          <span className="rounded-lg bg-white/10 px-2 py-1 text-xs text-white/70">Active</span>
        </div>
      </div>
    </section>
  );
}