'use client'; // BẮT BUỘC: Cho phép dùng useState, useEffect

import { useState, useEffect } from 'react';
import { fetchMarkets } from '@/lib/api'; // 1. Import hàm gọi API
import MarketCard from "./MarketCard"; // Giữ lại MarketCard của bạn
import Link from 'next/link';

// 2. Định nghĩa kiểu dữ liệu cho market (từ database)
// (Nếu bạn dùng JavaScript, bạn có thể bỏ phần interface này)
interface MarketFromDB {
  id: number;
  question: string;
  category: string | null;
  status: string;
  outcomes: any[]; // Đây là mảng [ { id, type }, { id, type } ]
  created_at: string;
  end_date: string;
}

export default function MarketsSection({ filterCategory = 'All Markets', filterQuery = '' }: { filterCategory?: string; filterQuery?: string }) {
  // 3. Tạo state để lưu dữ liệu
  const [markets, setMarkets] = useState<MarketFromDB[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // 4. Hook này sẽ tự động chạy 1 lần khi component được tải
  useEffect(() => {
    console.log("MarketsSection: Đang chuẩn bị gọi backend...");

    // 5. Đây chính là "TƯƠNG TÁC"!
    fetchMarkets()
      .then(data => {
        console.log("MarketsSection: Đã nhận được dữ liệu từ backend:", data);
        setMarkets(data); // Lưu dữ liệu từ DB vào state
        setIsLoading(false); // Tải xong
      })
      .catch(error => {
        console.error("MarketsSection: Lỗi khi gọi backend!", error);
        setIsLoading(false); // Tải lỗi
      });
  }, []); // Mảng rỗng [] nghĩa là chỉ chạy 1 lần

  // 6. Hiển thị "Đang tải..." trong khi chờ backend
  if (isLoading) {
    return (
      <section className="py-8">
         <div className="mb-4 flex items-center justify-between">
           <h2 className="text-lg font-semibold">Active Markets</h2>
         </div>
         <p className="text-gray-400">Đang tải thị trường...</p>
      </section>
    );
  }

  // 7. Hiển thị dữ liệu thật khi đã tải xong
  return (
    <section className="py-8">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold">Active Markets</h2>
        {/* Nút sort này tạm thời giữ nguyên, chưa có logic */}
        <div className="flex items-center gap-2 text-xs text-gray-300">
          <span>Sort by</span>
          <button className="rounded-md border border-white/10 bg-white/5 px-2 py-1">Volume</button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {markets.length === 0 ? (
          <p className="text-gray-400">Không tìm thấy thị trường nào. (Bạn có thể tạo market trong MySQL Workbench!)</p>
        ) : (
          // 8. Dùng markets từ state, không phải từ dữ liệu giả
          markets
            .filter((m) => {
              if (!filterCategory || filterCategory === 'All Markets') return true;
              const cat = (m.category || '').toLowerCase();
              return cat === filterCategory.toLowerCase();
            })
            .filter((m) => {
              const q = (m.question || '').toLowerCase();
              const c = (m.category || '').toLowerCase();
              const term = (filterQuery || '').toLowerCase().trim();
              if (!term) return true;
              return q.includes(term) || c.includes(term);
            })
            .map((m) => ( 
            <Link key={m.id} href={`/event/${m.id}`} className="block h-[260px]">
              {/* Truyền dữ liệu từ database (m) vào MarketCard.
                Lưu ý: MarketCard của bạn cần yes, no, volume.
                Database của chúng ta chưa có dữ liệu này, nên chúng ta sẽ
                truyền dữ liệu giả (placeholder) cho các trường đó.
              */}
              <MarketCard 
                title={m.question} // Dùng "question" từ DB
                category={m.category || 'General'} // Dùng "category" từ DB
                yes={50} // Dữ liệu giả (vì DB chưa có)
                no={50}  // Dữ liệu giả
                volume={"$0"} // placeholder
                endsIn={computeEndsIn(m.created_at, m.end_date)} // hiển thị chênh lệch tạo -> kết thúc
              />
            </Link>
          ))
        )}
      </div>

      <div className="mt-6 flex justify-center">
        <button className="rounded-md border border-white/10 bg-white/5 px-4 py-2 text-sm hover:bg-white/10">
          Load More Markets
        </button>
      </div>
    </section>
  );
}

// Đổi milliseconds chênh lệch giữa created_at và end_date thành chuỗi "Xd Yh Zm"
function computeEndsIn(createdAt: string, endDate: string): string {
  if (!createdAt || !endDate) return "-";
  const start = new Date(createdAt);
  const end = new Date(endDate);
  if (isNaN(start.getTime()) || isNaN(end.getTime())) return "-";
  const diffMs = end.getTime() - start.getTime();
  if (diffMs <= 0) return "0m";
  const totalMinutes = Math.floor(diffMs / (1000 * 60));
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;
  const parts: string[] = [];
  if (days > 0) parts.push(`${days}d`);
  if (hours > 0) parts.push(`${hours}h`);
  parts.push(`${minutes}m`);
  return parts.join(' ');
}

