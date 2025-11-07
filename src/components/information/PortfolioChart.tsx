export default function PortfolioChart() {
  return (
    <section className="mt-6 rounded-xl border border-white/10 bg-white/5">
      <div className="flex items-center justify-between p-4">
        <h2 className="text-sm font-medium">Portfolio Performance</h2>
        <div className="flex items-center gap-2 text-xs text-white/60">
          <button className="rounded-md bg-white/10 px-2 py-1 hover:bg-white/20">1W</button>
          <button className="rounded-md bg-white/10 px-2 py-1 hover:bg-white/20">1M</button>
          <button className="rounded-md bg-white/10 px-2 py-1 hover:bg-white/20">1Y</button>
        </div>
      </div>
      <div className="h-48 w-full">
        <svg className="h-full w-full" viewBox="0 0 400 160" preserveAspectRatio="none">
          <defs>
            <linearGradient id="grad" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#22c55e" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0,120 L60,110 L120,115 L180,100 L240,95 L300,90 L360,85 L400,80" stroke="#22c55e" strokeWidth="2" fill="none" />
          <path d="M0,120 L60,110 L120,115 L180,100 L240,95 L300,90 L360,85 L400,80 L400,160 L0,160 Z" fill="url(#grad)" />
        </svg>
      </div>
    </section>
  );
}