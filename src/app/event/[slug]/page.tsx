import EventHeader from "@/components/event/EventHeader";
import PriceChart from "@/components/event/PriceChart";
import MarketStats from "@/components/event/MarketStats";
import RecentTrades from "@/components/event/RecentTrades";
import TopTraders from "@/components/event/TopTraders";
import TradeCards from "@/components/event/TradeCards";
import ActionBar from "@/components/event/ActionBar";
import InfoTabs from "@/components/event/InfoTabs";

export default async function EventDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  // Extract marketId from slug (assuming slug format like "market-0" or just "0")
  const marketId = parseInt(slug.replace('market-', '')) || 0;
  console.log('=== DEBUG ===');
  console.log('Slug:', slug);
  console.log('MarketId:', marketId);
  const category = "Crypto";
  const endsIn = "45d 12h 34m";

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
      <div className="mb-4">
        <EventHeader marketId={marketId} category={category} endsIn={endsIn} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <TradeCards marketId={marketId} />
          <ActionBar />
          <InfoTabs />
        </div>
        <div className="space-y-6">
          <MarketStats marketId={marketId} />
          <RecentTrades />
          <TopTraders />
        </div>
      </div>
    </section>
  );
}