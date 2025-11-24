import type { TradeRow } from "@/schema/information";

export default function OrdersTable({ rows }: { rows: TradeRow[] }) {
  return (
    <section className="mt-6 rounded-xl border border-white/10 bg-white/5">
      <div className="flex items-center justify-between p-4">
        <h2 className="text-sm font-medium">Orders</h2>
        <div className="flex items-center gap-2 text-xs">
          <button className="rounded-md border border-white/10 bg-white/5 px-2 py-1 hover:bg-white/10">All</button>
          <button className="rounded-md border border-white/10 bg-white/5 px-2 py-1 hover:bg-white/10">Buy</button>
          <button className="rounded-md border border-white/10 bg-white/5 px-2 py-1 hover:bg-white/10">Sell</button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left text-white/60">
              <th className="px-4 py-3">Market</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Amount</th>
              <th className="px-4 py-3">Shares</th>
              <th className="px-4 py-3">Price / Share</th>
              <th className="px-4 py-3">Timestamp</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-t border-white/5 hover:bg-white/5">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-2 w-2 rounded-full bg-indigo-400" />
                    <span className="text-white/90">{r.market}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-white/80">{r.type}</td>
                <td className="px-4 py-3">{r.amount}</td>
                <td className="px-4 py-3">{r.shares}</td>
                <td className="px-4 py-3">{r.pricePerShare}</td>
                <td className="px-4 py-3 text-white/70">{r.timestamp}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <button className="rounded-md bg-white/10 px-2 py-1 text-xs font-medium hover:bg-white/20">Details</button>
                    <a className="rounded-md bg-indigo-600 px-2 py-1 text-xs font-medium hover:bg-indigo-500" href={r.txLink} target="_blank" rel="noreferrer">View Tx</a>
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