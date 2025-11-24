
"use client";

import { useState } from "react";
import Hero from "@/components/Hero";
import CategoryTabs from "@/components/CategoryTabs";
import MarketsSection from "@/components/MarketsSection";
import StatsSection from "@/components/StatsSection";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All Markets");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const handleSearch = (q: string) => setSearchQuery(q);
  return (
    <div className="min-h-screen w-full bg-slate-950 text-white">
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Hero query={searchQuery} onSearch={handleSearch} />
        <CategoryTabs selected={selectedCategory} onSelect={setSelectedCategory} />
        <MarketsSection filterCategory={selectedCategory} filterQuery={searchQuery} />
        <StatsSection />
      </main>
    </div>
  );
}
