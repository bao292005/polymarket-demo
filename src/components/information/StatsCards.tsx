export default function StatsCards() {
  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <div className="rounded-xl border border-white/10 bg-white/5 p-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs text-white/60">Total Portfolio Value</div>
            <div className="mt-1 text-2xl font-semibold">$24,567.89</div>
          </div>
          <span className="rounded-lg bg-emerald-500/20 px-2 py-1 text-xs text-emerald-400">+1.8%</span>
        </div>
      </div>
      <div className="rounded-xl border border-white/10 bg-white/5 p-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs text-white/60">Total PnL</div>
            <div className="mt-1 text-2xl font-semibold text-emerald-400">+$3,456.78</div>
          </div>
          <span className="rounded-lg bg-emerald-500/20 px-2 py-1 text-xs text-emerald-400">+4.0%</span>
        </div>
      </div>
      <div className="rounded-xl border border-white/10 bg-white/5 p-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs text-white/60">Open Markets</div>
            <div className="mt-1 text-2xl font-semibold">12</div>
          </div>
          <span className="rounded-lg bg-white/10 px-2 py-1 text-xs text-white/70">Active</span>
        </div>
      </div>
    </section>
  );
}