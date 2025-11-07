import type { MarketCardProps } from "@/schema/market";

export default function MarketCard({
  title,
  category,
  yes,
  no,
  volume,
  endsIn,
}: MarketCardProps) {
  return (
    <div className="flex h-full flex-col rounded-lg border border-white/10 bg-white/5 p-4">
      <div className="flex items-center justify-between text-xs text-gray-300">
        <span className="rounded-md bg-white/10 px-2 py-1 font-medium">
          {category}
        </span>
        <span className="text-gray-400">Ends in {endsIn}</span>
      </div>
      <h3 className="mt-3 min-h-[48px] text-base font-semibold leading-6 text-white line-clamp-2">{title}</h3>

      <div className="mt-4 grid grid-cols-3 gap-4 text-xs">
        <div>
          <div className="text-gray-400">Yes</div>
          <div className="text-green-400 text-lg font-bold">{yes}%</div>
        </div>
        <div>
          <div className="text-gray-400">No</div>
          <div className="text-rose-400 text-lg font-bold">{no}%</div>
        </div>
        <div className="text-right">
          <div className="text-gray-400">Volume</div>
          <div className="text-gray-200 font-semibold">{volume}</div>
        </div>
      </div>

      <button className="mt-auto rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold hover:bg-indigo-500">
        Trade Now
      </button>
    </div>
  );
}