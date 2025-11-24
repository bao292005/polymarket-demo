// Trang nội dung, NavBar và Footer đã nằm ở layout
import InformationHeader from "@/components/information/InformationHeader";
import PortfolioChart from "@/components/information/PortfolioChart";
import OrdersTable from "@/components/information/OrdersTable";
import type { TradeRow } from "@/schema/information";
import fs from "node:fs/promises";
import path from "node:path";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

type Trade = {
  txHash?: string;
  marketId: number;
  outcomeId: number;
  trade_type: string; // 'BUY' | 'SELL' (hiện tại đang 'BUY')
  amount: number;
  shares: number;
  pricePerShare: number;
  createdAt?: string;
};

function normalizeTrades(raw: any[]): Trade[] {
  return (raw || []).map((t) => ({
    txHash: (t.tx_hash ?? t.txHash) || undefined,
    marketId: Number(t.market_id ?? t.marketId ?? 0),
    outcomeId: Number(t.outcome_id ?? t.outcomeId ?? 0),
    trade_type: String(t.trade_type ?? t.trade_type ?? 'BUY'),
    amount: Number(t.amount ?? 0),
    shares: Number(t.shares ?? 0),
    pricePerShare: Number(t.price_per_share ?? t.pricePerShare ?? 0),
    createdAt: t.timestamp ?? t.createdAt,
  }));
}

async function fetchTrades(): Promise<Trade[]> {
  try {
    const res = await fetch(`${API_URL}/trades`, { cache: 'no-store' });
    if (!res.ok) throw new Error(`Fetch trades failed: ${res.status}`);
    const json = await res.json();
    return normalizeTrades(json);
  } catch (err) {
    // Fallback đọc từ file cục bộ
    try {
      const file = await fs.readFile(path.join(process.cwd(), 'data', 'trades.json'), 'utf-8');
      const json = JSON.parse(file);
      return normalizeTrades(json);
    } catch {
      return [];
    }
  }
}

function formatCurrency(n: number) {
  return `$${n.toLocaleString(undefined, { maximumFractionDigits: 2, minimumFractionDigits: 2 })}`;
}

export default async function InformationPage() {
  const trades = await fetchTrades();
  // Sắp xếp theo thời gian giảm dần
  trades.sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());

  // Chuyển sang TradeRow để hiển thị từng lệnh
  const rows: TradeRow[] = trades.map((t) => ({
    txHash: t.txHash,
    txLink: t.txHash ? `${process.env.NEXT_PUBLIC_EXPLORER_BASE_URL || 'https://sepolia.etherscan.io'}/tx/${t.txHash}` : '#',
    market: `Market #${t.marketId}`,
    // Dùng nguyên giá trị trade_type từ DB, không ép kiểu
    type: t.trade_type,
    amount: formatCurrency(Math.max(0, t.amount)),
    shares: `${Math.max(0, t.shares).toFixed(4)}`,
    pricePerShare: `${t.pricePerShare.toFixed(6)}`,
    timestamp: t.createdAt,
  }));

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <InformationHeader />
      {/* <PortfolioChart /> */}
      <OrdersTable rows={rows} />
    </section>
  );
}