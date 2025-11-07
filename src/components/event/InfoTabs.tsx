export default function InfoTabs() {
  return (
    <section className="rounded-xl border border-white/10 bg-white/5">
      <div className="flex items-center gap-2 border-b border-white/10 p-3 text-sm">
        <button className="rounded-md bg-white/10 px-2 py-1">Overview</button>
        <button className="rounded-md px-2 py-1 text-white/70 hover:bg-white/10">Trades</button>
        <button className="rounded-md px-2 py-1 text-white/70 hover:bg-white/10">Comments</button>
        <button className="rounded-md px-2 py-1 text-white/70 hover:bg-white/10">Oracle Data</button>
      </div>
      <div className="grid grid-cols-1 gap-8 p-4 md:grid-cols-3">
        <div className="md:col-span-2 space-y-4">
          <div className="flex justify-between text-sm">
            <span className="text-white/60">Total Volume</span>
            <span className="font-semibold">$2,450,000</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-white/60">Total Traders</span>
            <span className="font-semibold">1,847</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-white/60">Liquidity</span>
            <span className="font-semibold">$890,000</span>
          </div>

          <div className="mt-4 text-sm">
            <h3 className="text-white/80">Market Rules</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-white/70">
              <li>Market resolves based on price data from major exchanges</li>
              <li>Price must be sustained for at least 5 minutes</li>
              <li>Resolution occurs within 24 hours of market close</li>
              <li>Oracle data provided by Chainlink and CoinGecko</li>
            </ul>
          </div>
        </div>
        <div className="space-y-2 text-sm">
          <div className="rounded-lg border border-white/10 bg-white/5 p-3">
            <div className="text-white/60">Notes</div>
            <p className="mt-2 text-white/80">This is a demo layout. Replace with live data.</p>
          </div>
        </div>
      </div>
    </section>
  );
}