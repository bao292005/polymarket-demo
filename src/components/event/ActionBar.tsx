export default function ActionBar() {
  return (
    <section className="mt-4 flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-3">
      <div className="flex items-center gap-2">
        <button className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-medium hover:bg-indigo-500">+ Buy Shares</button>
        <button className="rounded-md bg-white/10 px-3 py-2 text-sm font-medium hover:bg-white/20">— Sell Shares</button>
      </div>
      <div className="text-xs text-white/70">Your Position: 150 YES shares ($97.50)</div>
    </section>
  );
}