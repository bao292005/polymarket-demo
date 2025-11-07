"use client";

import "@rainbow-me/rainbowkit/styles.css";
import {
  RainbowKitProvider,
  getDefaultConfig,
  darkTheme,
} from "@rainbow-me/rainbowkit";
import {
  WagmiProvider,
} from "wagmi";
import { sepolia, baseSepolia } from "wagmi/chains";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { http } from "viem";

// Tránh khởi tạo nhiều lần (HMR/StrictMode) gây cảnh báo WalletConnect
declare global {
  // eslint-disable-next-line no-var
  var __WAGMI_CONFIG__: any | undefined;
  // eslint-disable-next-line no-var
  var __QUERY_CLIENT__: import("@tanstack/react-query").QueryClient | undefined;
}

const config = globalThis.__WAGMI_CONFIG__ ?? (globalThis.__WAGMI_CONFIG__ = getDefaultConfig({
  appName: 'SimpleSaving DApp',

  projectId: process.env.NEXT_PUBLIC_WC_PROJECT_ID!, 
  chains: [sepolia, baseSepolia],
  transports: {
    [sepolia.id]: http('https://ethereum-sepolia.publicnode.com', { timeout: 10_000, retryCount: 1 }),
    [baseSepolia.id]: http('https://rpc.ankr.com/base_sepolia', { timeout: 10_000, retryCount: 1 })
  },
  ssr: true,
}));
export { config }
const queryClient = globalThis.__QUERY_CLIENT__ ?? (globalThis.__QUERY_CLIENT__ = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 300_000,
      gcTime: 900_000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
}));

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider theme={darkTheme()}>
          {children}
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
