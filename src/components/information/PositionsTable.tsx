import type { PositionRow } from "@/schema/information";

export default function PositionsTable({ rows }: { rows: PositionRow[] }) {
  return (
    <section className="mt-6 rounded-xl border border-white/10 bg-white/5">
      <div className="flex items-center justify-between p-4">
        <h2 className="text-sm font-medium">Open Positions</h2>
        <div className="flex items-center gap-2 text-xs">
          <button className="rounded-md border border-white/10 bg-white/5 px-2 py-1 hover:bg-white/10">All Categories</button>
          <button className="rounded-md border border-white/10 bg-white/5 px-2 py-1 hover:bg-white/10">Sort by P/L</button>
          <button className="rounded-md border border-white/10 bg-white/5 px-2 py-1 hover:bg-white/10">Date</button>
          <button className="rounded-md border border-white/10 bg-white/5 px-2 py-1 hover:bg-white/10">Filter</button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left text-white/60">
              <th className="px-4 py-3">Market</th>
              <th className="px-4 py-3">Avg%</th>
              <th className="px-4 py-3">Shares</th>
              <th className="px-4 py-3">Buy Price</th>
              <th className="px-4 py-3">Cost</th>
              <th className="px-4 py-3">Value</th>
              <th className="px-4 py-3">P/L</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-t border-white/5 hover:bg-white/5">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                    <span className="text-white/90">{r.market}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-white/80">{r.avg}</td>
                <td className="px-4 py-3 text-white/80">{r.shares}</td>
                <td className="px-4 py-3">{r.buyPrice}</td>
                <td className="px-4 py-3">{r.cost}</td>
                <td className="px-4 py-3">{r.value}</td>
                <td className={`px-4 py-3 font-medium ${r.pnlClass}`}>{r.pnl}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <button className="rounded-md bg-indigo-600 px-2 py-1 text-xs font-medium hover:bg-indigo-500">Buy</button>
                    <button className="rounded-md bg-white/10 px-2 py-1 text-xs font-medium hover:bg-white/20">Sell</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}