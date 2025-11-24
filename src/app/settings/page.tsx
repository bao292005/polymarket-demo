'use client';

import { useEffect, useState } from 'react';
import { useAccount } from 'wagmi';
import { ConnectButton } from '@rainbow-me/rainbowkit';



type UserSettings = {
  username: string;
  email: string;
  wallet_address: string;
  notifications: boolean;
};

export default function SettingsPage() {
  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
  const { address } = useAccount();
  const [form, setForm] = useState<UserSettings>({
    username: '',
    email: '',
    wallet_address: address ?? '',
    notifications: true,
  });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const update = (k: keyof UserSettings, v: any) => setForm((f) => ({ ...f, [k]: v }));

  // Luôn đồng bộ địa chỉ ví với tài khoản đang kết nối
  useEffect(() => {
    setForm((f) => ({ ...f, wallet_address: address ?? '' }));
  }, [address]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch(`${API_URL}/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      console.log(data);
      console.log(res);
      if (!res.ok || !data.ok) throw new Error(data.error || 'Lưu thông tin thất bại');
      setMessage('Đã lưu cài đặt của bạn thành công.');
      setForm((f) => ({ ...f, wallet_address: address ?? f.wallet_address }));  
    } catch (err) {
      setMessage((err as Error).message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Cài đặt tài khoản</h1>
        {/* <ConnectButton label="Kết nối ví" showBalance={false} /> */}
      </div>

      <form onSubmit={submit} className="mt-6 space-y-6">
        <div className="rounded-xl border border-white/10 bg-white/5 p-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm text-white/70">Tên hiển thị</label>
              <input
                type="text"
                value={form.username}
                onChange={(e) => update('username', e.target.value)}
                className="mt-1 w-full rounded-md bg-white/10 border border-white/20 px-3 py-2 text-sm"
                placeholder="Ví dụ: Bao Nguyen"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-white/70">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => update('email', e.target.value)}
                className="mt-1 w-full rounded-md bg-white/10 border border-white/20 px-3 py-2 text-sm"
                placeholder="you@example.com"
                required
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm text-white/70">Địa chỉ ví</label>
              <input
                type="text"
                value={form.wallet_address}
                readOnly
                className="mt-1 w-full rounded-md bg-white/10 border border-white/20 px-3 py-2 text-sm"
                placeholder="Kết nối ví để tự động điền"
              />
              <p className="mt-1 text-xs text-white/60">Địa chỉ ví được đồng bộ tự động. Hãy nhấn nút "Kết nối ví" nếu chưa đăng nhập.</p>
            </div>
            <div className="flex items-center gap-2">
              <input
                id="notifications"
                type="checkbox"
                checked={form.notifications}
                onChange={(e) => update('notifications', e.target.checked)}
                className="h-4 w-4 rounded border-white/30 bg-white/10"
              />
              <label htmlFor="notifications" className="text-sm text-white/80">Nhận thông báo giao dịch</label>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={saving}
            className="rounded-md bg-emerald-600 px-4 py-2 text-sm font-semibold hover:bg-emerald-500 disabled:opacity-50"
          >
            {saving ? 'Đang lưu...' : 'Lưu cài đặt'}
          </button>
          {message && (
            <span className="text-sm text-white/80">{message}</span>
          )}
        </div>
      </form>
    </section>
  );
}