'use client';

import { useState } from 'react';
import { useMarketStats, useCollateralInfo } from '@/hooks/useMarket';
import { useTrade, useApproveCollateral } from '@/hooks/useTrade';
import { useAccount } from 'wagmi';

interface TradeCardsProps {
  marketId: number;
}

export default function TradeCards({ marketId }: TradeCardsProps) {
  const { yesPrice, noPrice, isLoading } = useMarketStats(marketId);
  const { buyShares, isLoading: isTrading } = useTrade();
  const { approveCollateral, isLoading: isApproving } = useApproveCollateral();
  const { collateralAddress, decimals, isLoading: isCollateralLoading } = useCollateralInfo();
  const { address } = useAccount();
  const [amount, setAmount] = useState('10');
  const [actionStep, setActionStep] = useState<'idle' | 'approving' | 'buying'>('idle');
  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
  const handleBuy = async (outcomeYes: boolean) => {
    if (!address) {
      alert('Please connect your wallet first');
      return;
    }

    try {
      if (!collateralAddress) {
        // Nếu chưa có địa chỉ collateral, dừng lại và để nút bị vô hiệu hóa
        alert('Collateral address not available. Please contact support.');
        return;
      }
      // Approve xong mới Buy (tuần tự, có trạng thái rõ ràng)
      setActionStep('approving');
      console.log('Approving collateral:', collateralAddress, amount, Number(decimals));
      await approveCollateral(collateralAddress, amount, Number(decimals));

      setActionStep('buying');
      const txHash = await buyShares(marketId, outcomeYes, amount, Number(decimals));

      // Sau khi giao dịch mua xác nhận, ghi nhận vào DB qua API nội bộ
      try {
        const selectedPricePercent = outcomeYes ? yesPrice : noPrice; // 0-100
        const pricePerShare = selectedPricePercent / 100; // USD mỗi share (0.0-1.0)
        const amountNumber = Number(amount);
        const shares = pricePerShare > 0 ? amountNumber / pricePerShare : 0;

        // Tra cứu user_id từ database bằng địa chỉ ví
        let userId: string | null = null;
        try {
          const usersRes = await fetch(`${API_URL}/users`);
          if (usersRes.ok) {
            const users = await usersRes.json();
            const arr = Array.isArray(users) ? users : (users?.users ?? []);
            const found = arr.find((u: any) => {
              const w = (u.wallet_address ?? u.wallet ?? '').toLowerCase();
              return w && address && w === address.toLowerCase();
            });
            userId = found?.id ?? null;
          }
        } catch (e) {
          console.warn('Lookup user_id by address failed:', e);
        }

        if (!txHash) {
          throw new Error('Transaction hash is missing');
        }

        const payload = {
          tx_hash: txHash,
          user_id: userId ?? address,
          market_id: marketId,
          trade_type: outcomeYes ? 'YES' : 'NO',
          amount: amountNumber,
          shares,
          price_per_share: pricePerShare,
          timestamp: new Date().toISOString(),
        };

        console.log('Posting trade payload:', payload);

        const res = await fetch(`${API_URL}/trades`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const resText = await res.text().catch(() => '');
        console.log('Trade log API response:', { status: res.status, ok: res.ok, url: res.url, body: resText });

        if (!res.ok) {
          console.warn('Trade log API returned non-OK:', res.status, resText);
        }
      } catch (logErr) {
        console.warn('Could not log trade to DB:', logErr);
      }
      setActionStep('idle');
    } catch (error) {
      console.error('Trade failed:', error);
      alert('Trade failed. Please try again.');
      setActionStep('idle');
    }
  };

  if (isLoading || isCollateralLoading) {
    return (
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-emerald-700/30 bg-emerald-900/20 p-4 animate-pulse">
          <div className="h-20 bg-white/10 rounded"></div>
          <div className="mt-4 h-10 bg-white/10 rounded"></div>
        </div>
        <div className="rounded-xl border border-rose-700/30 bg-rose-900/20 p-4 animate-pulse">
          <div className="h-20 bg-white/10 rounded"></div>
          <div className="mt-4 h-10 bg-white/10 rounded"></div>
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <div className="flex items-center gap-2">
        <input
          type="number"
          value={amount}
          onChange={(e) => {
            setAmount(e.target.value);
            console.log('Amount changed:', e.target.value);
          }}
          placeholder="Amount to invest"
          className="flex-1 rounded-md bg-white/10 border border-white/20 px-3 py-2 text-sm"
          min="0"
          step="0.1"
        />
        <span className="text-sm text-white/60">USDC</span>
      </div>
      
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-emerald-700/30 bg-emerald-900/20 p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-emerald-300">YES</div>
              <div className="mt-1 text-3xl font-bold text-emerald-400">{yesPrice.toFixed(1)}¢</div>
              <div className="text-xs text-emerald-300">{yesPrice.toFixed(1)}% chance</div>
            </div>
            <span className="text-emerald-400">+0.0%</span>
          </div>
          <button 
            onClick={() => handleBuy(true)}
            disabled={actionStep !== 'idle' || isApproving || isTrading || !address || !collateralAddress}
            className="mt-4 w-full rounded-md bg-emerald-600 px-3 py-2 text-sm font-semibold hover:bg-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {actionStep === 'approving' ? 'Approving...' : actionStep === 'buying' ? 'Buying...' : 'Buy YES'}
          </button>
        </div>

        <div className="rounded-xl border border-rose-700/30 bg-rose-900/20 p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-rose-300">NO</div>
              <div className="mt-1 text-3xl font-bold text-rose-400">{noPrice.toFixed(1)}¢</div>
              <div className="text-xs text-rose-300">{noPrice.toFixed(1)}% chance</div>
            </div>
            <span className="text-rose-400">-0.0%</span>
          </div>
          <button 
            onClick={() => handleBuy(false)}
            disabled={actionStep !== 'idle' || isApproving || isTrading || !address || !collateralAddress}
            className="mt-4 w-full rounded-md bg-rose-600 px-3 py-2 text-sm font-semibold hover:bg-rose-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {actionStep === 'approving' ? 'Approving...' : actionStep === 'buying' ? 'Buying...' : 'Buy NO'}
          </button>
        </div>
      </div>
    </section>
  );
}