"use client";
import Image from "next/image";
import Link from "next/link";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useEffect, useRef, useState } from "react";
import { useDisconnect } from "wagmi";




export default function NavBar() {
  const { disconnect } = useDisconnect();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0f141b]/80 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Image src="/globe.svg" alt="logo" width={20} height={20} />
            <span className="text-sm font-semibold tracking-wide">Binary Market</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-gray-300">
            <Link href="/" className="hover:text-white">Markets</Link>
            <Link href="#" className="hover:text-white">Trending</Link>
            <Link href="#" className="hover:text-white">Analytics</Link>
            <Link href="#" className="hover:text-white">Docs</Link>
          </nav>
          <div className="flex items-center gap-3">
            <input
              className="hidden sm:block w-52 rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-white/20"
              placeholder="Search markets..."
            />

            <ConnectButton.Custom>
              {({ account, chain, mounted, openConnectModal, openAccountModal }) => {
                const ready = mounted;
                const connected = ready && account && chain;

                if (!connected) {
                  return (
                    <button
                      onClick={openConnectModal}
                      className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500"
                    >
                      Connect Wallet
                    </button>
                  );
                }

                return (
                  <div className="relative" ref={menuRef}>
                    <button
                      onClick={() => setMenuOpen((v) => !v)}
                      className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-2 py-1 hover:bg-white/10"
                    >
                      <span className="inline-block h-8 w-8 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500" />
                      <span className="hidden sm:block text-sm font-semibold">
                        {account?.displayName}
                      </span>
                    </button>

                    {menuOpen && (
                      <div className="absolute right-0 mt-2 w-80 overflow-hidden rounded-2xl border border-white/10 bg-[#0f141b] text-white shadow-xl">
                        <div className="flex items-center justify-between p-4">
                          <div className="flex items-center gap-3">
                            <span className="inline-block h-10 w-10 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500" />
                            <div className="leading-tight">
                              <div className="text-base font-semibold">
                                {account?.displayName ?? "Account"}
                              </div>
                              <div className="flex items-center gap-2 text-sm text-slate-400">
                                <span>
                                  {account?.address?.slice(0, 6)}...
                                  {account?.address?.slice(-4)}
                                </span>
                                <button
                                  onClick={() => navigator.clipboard.writeText(account?.address ?? "")}
                                  className="rounded p-1 text-slate-400 hover:bg-white/10"
                                  title="Copy address"
                                >
                                  📋
                                </button>
                              </div>
                            </div>
                          </div>
                          <button
                            onClick={openAccountModal}
                            className="rounded-full p-2 text-white/80 hover:bg-white/10"
                            aria-label="Settings"
                          >
                            ⚙️
                          </button>
                        </div>

                        <div className="border-t border-white/10" />

                        <ul className="space-y-3 p-4 text-sm">
                          <li>
                            <Link href="#" className="flex items-center gap-3 hover:text-slate-200">
                              <span>🏆</span>
                              <span>Leaderboard</span>
                            </Link>
                          </li>
                          <li>
                            <Link href="#" className="flex items-center gap-3 hover:text-slate-200">
                              <span>💎</span>
                              <span>Rewards</span>
                            </Link>
                          </li>
                          <li>
                            <Link href="/information" className="flex items-center gap-3 hover:text-slate-200">
                              <span>🔌</span>
                              <span>APIs</span>
                            </Link>
                          </li>
                          <li>
                            <Link href="/information" className="flex items-center gap-3 hover:text-slate-200">
                              <span>🧑‍💻</span>
                              <span>Builders</span>
                            </Link>
                          </li>
                          <li className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <span>🌙</span>
                              <span>Dark mode</span>
                            </div>
                            <button
                              onClick={() => setIsDark((v) => !v)}
                              className="relative inline-flex h-6 w-10 items-center rounded-full bg-white/20"
                            >
                              <span
                                className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${isDark ? "translate-x-5" : "translate-x-1"}`}
                              />
                            </button>
                          </li>
                        </ul>

                        <div className="border-t border-white/10" />

                        <ul className="space-y-3 p-4 text-sm">
                          <li>
                            <Link href="#" className="flex items-center gap-3 hover:text-slate-200">
                              <span>📈</span>
                              <span>Accuracy</span>
                            </Link>
                          </li>
                          <li>
                            <Link href="#" className="flex items-center gap-3 hover:text-slate-200">
                              <span>👀</span>
                              <span>Watchlist</span>
                            </Link>
                          </li>
                          <li>
                            <Link href="#" className="flex items-center gap-3 hover:text-slate-200">
                              <span>📚</span>
                              <span>Documentation</span>
                            </Link>
                          </li>
                          <li>
                            <Link href="#" className="flex items-center gap-3 hover:text-slate-200">
                              <span>📜</span>
                              <span>Terms of Use</span>
                            </Link>
                          </li>
                          <li>
                            <button
                              onClick={() => {
                                disconnect();
                                setMenuOpen(false);
                              }}
                              className="flex items-center gap-3 text-red-600 hover:text-red-700"
                            >
                              <span>🚪</span>
                              <span>Logout</span>
                            </button>
                          </li>
                        </ul>
                      </div>
                    )}
                  </div>
                );
              }}
            </ConnectButton.Custom>
          </div>
        </div>
      </div>
    </header>
  );
}