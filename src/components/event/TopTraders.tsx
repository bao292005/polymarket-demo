export default function TopTraders() {
  const top = [
    { name: "CryptoWhale", pnl: "+$12,450 PnL" },
    { name: "ETHMaxi", pnl: "+$8,200 PnL" },
    { name: "DegenTrader", pnl: "+$6,730 PnL" },
  ];
  return (
    <section className="rounded-xl border border-white/10 bg-white/5 p-4">
      <h2 className="text-sm font-medium">Top Traders</h2>
      <ul className="mt-3 space-y-2 text-sm">
        {top.map((t) => (
          <li key={t.name} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="inline-block h-6 w-6 rounded-full bg-white/10" />
              <span>{t.name}</span>
            </div>
            <span className="text-emerald-400">{t.pnl}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}