
import Hero from "@/components/Hero";
import CategoryTabs from "@/components/CategoryTabs";
import MarketsSection from "@/components/MarketsSection";
import StatsSection from "@/components/StatsSection";


export default function Home() {
  return (
    <div className="min-h-screen w-full bg-slate-950 text-white">
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Hero />
        <CategoryTabs />
        <MarketsSection />
        <StatsSection />
      </main>
    </div>
  );
}
