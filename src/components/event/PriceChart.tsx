export default function PriceChart() {
  return (
    <section className="rounded-xl border border-white/10 bg-white/5 p-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-medium">Price Movement</h2>
        <div className="flex items-center gap-2 text-xs text-white/60">
          <button className="rounded-md bg-white/10 px-2 py-1 hover:bg-white/20">24H</button>
          <button className="rounded-md bg-white/10 px-2 py-1 hover:bg-white/20">7D</button>
          <button className="rounded-md bg-white/10 px-2 py-1 hover:bg-white/20">30D</button>
          <button className="rounded-md bg-white/10 px-2 py-1 hover:bg-white/20">ALL</button>
        </div>
      </div>
      <div className="mt-3 h-52 w-full">
        <svg className="h-full w-full" viewBox="0 0 400 160" preserveAspectRatio="none">
          <defs>
            <linearGradient id="ev-grad" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0,120 L60,110 L120,113 L180,106 L240,102 L300,98 L360,94 L400,90" stroke="#6366f1" strokeWidth="2" fill="none" />
          <path d="M0,120 L60,110 L120,113 L180,106 L240,102 L300,98 L360,94 L400,90 L400,160 L0,160 Z" fill="url(#ev-grad)" />
        </svg>
      </div>
    </section>
  );
}