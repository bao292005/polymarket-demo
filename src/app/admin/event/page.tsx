"use client";

import { useEffect, useMemo, useState } from "react";
import { useAccount, useWriteContract, usePublicClient } from "wagmi";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { MultiMarketCPMMABI } from "@/lib/contracts/MultiMarketCPMM";

type AdminEventForm = {
  question: string;
  description: string;
  image_url: string;
  category: string;
  status: 'OPEN' | 'CLOSED';
  resolved_outcome: '' | 'YES' | 'NO';
  outcomes_types: string[]; // e.g., ["YES", "NO"]
};

export default function AdminEventPage() {
  const { address, isConnected } = useAccount();
  const adminAddress = useMemo(() => (process.env.NEXT_PUBLIC_ADMIN_WALLET_ADDRESS || '').toLowerCase(), []);
  const [message, setMessage] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const { writeContract } = useWriteContract();
  const publicClient = usePublicClient();
  const CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_MULTIMARKET_CONTRACT_ADDRESS as `0x${string}`;
  const CHAIN_ID = Number(process.env.NEXT_PUBLIC_CHAIN_ID) || 11155111;
  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

  const [form, setForm] = useState<AdminEventForm>({
    question: "",
    description: "",
    image_url: "",
    category: "Crypto",
    status: 'OPEN',
    resolved_outcome: '',
    outcomes_types: ["YES", "NO"],
  });

  const canAccess = isConnected && address?.toLowerCase() === adminAddress && adminAddress.length > 0;

  // không còn cần cập nhật slug/marketId, id sẽ lấy từ on-chain
  useEffect(() => {}, []);

  const update = (k: keyof AdminEventForm, v: any) => setForm((f) => ({ ...f, [k]: v }));
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    if (!canAccess) {
      setMessage("Bạn không có quyền tạo sự kiện.");
      return;
    }
    if (!form.question) {
      setMessage("Vui lòng nhập Question.");
      return;
    }
    setSaving(true);
    try {
      if (!CONTRACT_ADDRESS) throw new Error("Chưa cấu hình NEXT_PUBLIC_MULTIMARKET_CONTRACT_ADDRESS");

      // 1) Gọi createMarket on-chain với question
      const txHash = await writeContract({
        address: CONTRACT_ADDRESS,
        abi: MultiMarketCPMMABI,
        functionName: "createMarket",
        args: [form.question],
        chainId: CHAIN_ID,
      });
      if (publicClient && txHash) {
        await publicClient.waitForTransactionReceipt({ hash: txHash });
      }

      // 2) Đọc nextMarketId để suy ra marketId vừa tạo (next - 1)
      let newMarketId: number = 0;
      try {
        if (publicClient) {
          const nextId = await publicClient.readContract({
            address: CONTRACT_ADDRESS,
            abi: MultiMarketCPMMABI,
            functionName: "nextMarketId",
          });
          newMarketId = Number((nextId as bigint)) - 1;
        }
      } catch {}

      // 3) Chuẩn hóa dữ liệu theo schema DB và lưu vào backend
      const payload = {
        id: newMarketId,
        question: form.question,
        description: form.description,
        image_url: form.image_url,
        category: form.category,
        status: form.status,
        resolved_outcome: form.resolved_outcome || null,
        created_at: new Date().toISOString(),
        outcomes: (form.outcomes_types || []).map((t) => ({ id: null, type: t || null, current_price: null })),
      };

      const res = await fetch(`${API_URL}/markets`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      console.log(res);
      const json = await res.json();
      console.log(json);
      if (!json) throw new Error(json.error || "Không thể lưu sự kiện");
      setMessage("Tạo sự kiện thành công (on-chain + database)!");
      setForm({
        question: "",
        description: "",
        image_url: "",
        category: "Crypto",
        status: 'OPEN',
        resolved_outcome: '',
        outcomes_types: ["YES", "NO"],
      });
    } catch (err: any) {
      setMessage(err.message || "Có lỗi xảy ra khi lưu");
    } finally {
      setSaving(false);
    }
  };

  if (!adminAddress) {
    return (
      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-semibold">Admin - Tạo sự kiện</h1>
        <p className="mt-4 text-white/70">Chưa cấu hình env NEXT_PUBLIC_ADMIN_WALLET_ADDRESS. Hãy thêm địa chỉ ví admin vào env.</p>
      </section>
    );
  }

  if (!isConnected) {
    return (
      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Admin - Tạo sự kiện</h1>
          <ConnectButton label="Kết nối ví" showBalance={false} />
        </div>
        <p className="mt-4 text-white/70">Vui lòng kết nối ví để vào trang admin.</p>
      </section>
    );
  }

  if (!canAccess) {
    return (
      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Admin - Tạo sự kiện</h1>
          <ConnectButton label="Đổi ví" showBalance={false} />
        </div>
        <p className="mt-4 text-red-400">Bạn không có quyền truy cập trang này.</p>
        <p className="text-white/70">Ví đang kết nối: {address}</p>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Admin - Tạo sự kiện</h1>
        <ConnectButton label="Ví admin đã kết nối" showBalance={false} />
      </div>

      <form onSubmit={submit} className="mt-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-white/70">Question</label>
            <input
              type="text"
              value={form.question}
              onChange={(e) => update("question", e.target.value)}
              className="mt-1 w-full rounded-md bg-white/10 border border-white/20 px-3 py-2 text-sm"
              placeholder="Bitcoin sẽ vượt 100,000 USD vào năm 2025?"
            />
          </div>
          <div>
            <label className="block text-sm text-white/70">Category</label>
            <input
              type="text"
              value={form.category}
              onChange={(e) => update("category", e.target.value)}
              className="mt-1 w-full rounded-md bg-white/10 border border-white/20 px-3 py-2 text-sm"
              placeholder="Crypto"
            />
          </div>
          <div>
            <label className="block text-sm text-white/70">Image URL</label>
            <input
              type="text"
              value={form.image_url}
              onChange={(e) => update("image_url", e.target.value)}
              className="mt-1 w-full rounded-md bg-white/10 border border-white/20 px-3 py-2 text-sm"
              placeholder="https://example.com/btc.jpg"
            />
          </div>
          <div>
            <label className="block text-sm text-white/70">Status</label>
            <select
              value={form.status}
              onChange={(e) => update("status", e.target.value as 'OPEN' | 'CLOSED')}
              className="mt-1 w-full rounded-md bg-white/10 border border-white/20 px-3 py-2 text-sm"
            >
              <option value="OPEN">OPEN</option>
              <option value="CLOSED">CLOSED</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm text-white/70">Description</label>
          <textarea
            value={form.description}
            onChange={(e) => update("description", e.target.value)}
            className="mt-1 w-full rounded-md bg-white/10 border border-white/20 px-3 py-2 text-sm"
            rows={4}
            placeholder="Mô tả sự kiện"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-white/70">Resolved Outcome</label>
            <select
              value={form.resolved_outcome}
              onChange={(e) => update("resolved_outcome", e.target.value as '' | 'YES' | 'NO')}
              className="mt-1 w-full rounded-md bg-white/10 border border-white/20 px-3 py-2 text-sm"
            >
              <option value="">Chưa xác định</option>
              <option value="YES">YES</option>
              <option value="NO">NO</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-white/70">Outcomes Types</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={form.outcomes_types[0]}
                onChange={(e) => update("outcomes_types", [e.target.value, form.outcomes_types[1]])}
                className="mt-1 w-full rounded-md bg-white/10 border border-white/20 px-3 py-2 text-sm"
                placeholder="YES"
              />
              <input
                type="text"
                value={form.outcomes_types[1]}
                onChange={(e) => update("outcomes_types", [form.outcomes_types[0], e.target.value])}
                className="mt-1 w-full rounded-md bg-white/10 border border-white/20 px-3 py-2 text-sm"
                placeholder="NO"
              />
            </div>
          </div>
        </div>

        {/* Loại bỏ trường ngày bắt đầu/kết thúc để khớp schema DB hiện tại */}

        {message && <p className="text-sm text-white/80">{message}</p>}

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium hover:bg-blue-500 disabled:opacity-50"
        >
          {saving ? "Đang lưu…" : "Tạo sự kiện"}
        </button>
      </form>
    </section>
  );
}