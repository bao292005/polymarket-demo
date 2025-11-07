import MarketCard from "./MarketCard";
import type { Market } from "@/schema/market";

const markets: Market[] = [
  {
    title: "Will ETH surpass $5,000 by December 2025?",
    category: "Crypto",
    yes: 67,
    no: 33,
    volume: "$2.4M",
    endsIn: "143d",
  },
  {
    title: "Will the US pass comprehensive AI regulation by 2025?",
    category: "Politics",
    yes: 42,
    no: 58,
    volume: "$800K",
    endsIn: "98d",
  },
  {
    title: "Will Manchester City win the Premier League 2024–25?",
    category: "Sports",
    yes: 78,
    no: 22,
    volume: "$1.2M",
    endsIn: "52d",
  },
  {
    title: "Will xAI release GPT-5 before June 2025?",
    category: "AI & Tech",
    yes: 55,
    no: 45,
    volume: "$1.3M",
    endsIn: "210d",
  },
  {
    title: "Will Bitcoin reach $100,000 by end of 2025?",
    category: "Finance",
    yes: 71,
    no: 29,
    volume: "$2.7M",
    endsIn: "160d",
  },
  {
    title: "Will global CO2 levels decrease by 5% in 2025?",
    category: "Climate",
    yes: 23,
    no: 77,
    volume: "$443K",
    endsIn: "365d",
  },
];

export default function MarketsSection() {
  return (
    <section className="py-8">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold">Active Markets</h2>
        <div className="flex items-center gap-2 text-xs text-gray-300">
          <span>Sort by</span>
          <button className="rounded-md border border-white/10 bg-white/5 px-2 py-1">Volume</button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {markets.map((m) => (
          <div key={m.title} className="h-[260px]">
            <MarketCard {...m} />
          </div>
        ))}
      </div>

      <div className="mt-6 flex justify-center">
        <button className="rounded-md border border-white/10 bg-white/5 px-4 py-2 text-sm hover:bg-white/10">
          Load More Markets
        </button>
      </div>
    </section>
  );
}