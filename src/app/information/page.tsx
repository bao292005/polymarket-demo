// Trang nội dung, NavBar và Footer đã nằm ở layout
import InformationHeader from "@/components/information/InformationHeader";
import StatsCards from "@/components/information/StatsCards";
import PortfolioChart from "@/components/information/PortfolioChart";
import PositionsTable from "@/components/information/PositionsTable";
import type { PositionRow } from "@/schema/information";

export default function InformationPage() {
  const rows: PositionRow[] = [
    {
      market: "Will ETH surpass $3,000 by Dec 2025?",
      avg: "32",
      shares: "250",
      buyPrice: "$0.35",
      cost: "$87.50",
      value: "$100.00",
      pnl: "+$12.50 (+14%)",
      pnlClass: "text-emerald-400",
    },
    {
      market: "Will the US pass an AI regulation by 2025?",
      avg: "18",
      shares: "120",
      buyPrice: "$0.22",
      cost: "$26.40",
      value: "$21.60",
      pnl: "-$4.80 (-18%)",
      pnlClass: "text-red-400",
    },
    {
      market: "Will Man City win Premier League 2024-25?",
      avg: "58",
      shares: "80",
      buyPrice: "$0.60",
      cost: "$48.00",
      value: "$56.00",
      pnl: "+$8.00 (+16.7%)",
      pnlClass: "text-emerald-400",
    },
    {
      market: "Will a bill after election in Q1 2025 pass?",
      avg: "41",
      shares: "300",
      buyPrice: "$0.40",
      cost: "$120.00",
      value: "$111.00",
      pnl: "-$9.00 (-7.5%)",
      pnlClass: "text-red-400",
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <InformationHeader />
      <StatsCards />
      {/* <PortfolioChart /> */}
      <PositionsTable rows={rows} />
    </section>
  );
}