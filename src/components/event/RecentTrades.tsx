export default function RecentTrades() {
  const trades = [
    { side: "YES", price: 67, amount: "$1,200", time: "2m ago" },
    { side: "NO", price: 33, amount: "$1,050", time: "5m ago" },
    { side: "YES", price: 66, amount: "$2,100", time: "8m ago" },
    { side: "YES", price: 57, amount: "$750", time: "12m ago" },
    { side: "NO", price: 35, amount: "$950", time: "15m ago" },
  ];
  return (
    <section className="rounded-xl border border-white/10 bg-white/5 p-4">
      <h2 className="text-sm font-medium">Recent Trades</h2>
      <ul className="mt-3 space-y-2 text-sm">
        {trades.map((t, i) => (
          <li key={i} className="flex justify-between">
            <span className={t.side === "YES" ? "text-emerald-400" : "text-rose-400"}>{t.side} {t.price}¢</span>
            <span>{t.amount}</span>
            <span className="text-white/60">{t.time}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}