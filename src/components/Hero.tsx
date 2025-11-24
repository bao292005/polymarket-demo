"use client";

import { useState, useEffect } from "react";

export default function Hero({ query = "", onSearch }: { query?: string; onSearch?: (q: string) => void }) {
  const [localQuery, setLocalQuery] = useState<string>(query);
  useEffect(() => { setLocalQuery(query); }, [query]);
  const update = (val: string) => {
    setLocalQuery(val);
    onSearch?.(val);
  };
  return (
    <section className="py-14">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
          Trade on what you believe
        </h1>
        <p className="mt-3 text-sm sm:text-base text-gray-300">
          The world's leading decentralized prediction market. Bet on outcomes
          of real-world events using crypto.
        </p>
        <div className="mt-8 flex items-center gap-3">
          <input
            className="w-full flex-1 rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-white/20"
            placeholder="Search any market..."
            value={localQuery}
            onChange={(e) => update(e.target.value)}
          />
          <button
            onClick={() => onSearch?.(localQuery)}
            className="whitespace-nowrap rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold hover:bg-blue-500"
          >
            Explore Markets
          </button>
        </div>
      </div>
    </section>
  );
}