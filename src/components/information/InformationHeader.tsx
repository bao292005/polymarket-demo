export default function InformationHeader() {
  return (
    <section className="py-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">My Positions</h1>
          <p className="mt-1 text-sm text-white/60">Connected: 0x0c0b...E913</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium hover:bg-indigo-500">+ Deposit</button>
          <button className="rounded-lg bg-white/10 px-3 py-2 text-sm font-medium hover:bg-white/20">→ Withdraw</button>
          <button className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm font-medium hover:bg-white/10">Connect Wallet</button>
        </div>
      </div>
    </section>
  );
}