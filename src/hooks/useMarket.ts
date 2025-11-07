import { useReadContract } from 'wagmi';
import { MultiMarketCPMMABI, Market, Position, MarketPrice } from '@/lib/contracts/MultiMarketCPMM';

const CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_MULTIMARKET_CONTRACT_ADDRESS as `0x${string}`;
const CHAIN_ID = Number(process.env.NEXT_PUBLIC_CHAIN_ID) || 11155111; // default Sepolia
const COLLATERAL_OVERRIDE = process.env.NEXT_PUBLIC_COLLATERAL_ADDRESS as `0x${string}` | undefined;
const MARKET_ID = 0;
// const collateralAddress 

export function useMarket(marketId: number) {
  const { data: marketData, isLoading: isMarketLoading } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: MultiMarketCPMMABI,
    functionName: 'markets',
    args: [BigInt(marketId)],
    chainId: CHAIN_ID,
    query: { staleTime: 300_000, gcTime: 900_000, refetchOnWindowFocus: false, retry: 1 },
  });

  const { data: priceData, isLoading: isPriceLoading } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: MultiMarketCPMMABI,
    functionName: 'getPrice',
    args: [BigInt(marketId)],
    chainId: CHAIN_ID,
    query: { staleTime: 60_000, gcTime: 300_000, refetchOnWindowFocus: false, retry: 1 },
  });

  const market: Market | undefined = marketData ? {
    exists: marketData[0],
    question: marketData[1],
    yesPool: marketData[2],
    noPool: marketData[3],
    collateralPool: marketData[4],
    resolved: marketData[5],
    resolvedYes: marketData[6],
  } : undefined;

  const prices: MarketPrice | undefined = priceData ? {
    yesPrice: priceData[0],
    noPrice: priceData[1],
  } : undefined;

  return {
    market,
    prices,
    isLoading: isMarketLoading || isPriceLoading,
  };
}

export function useUserPosition(marketId: number, userAddress?: `0x${string}`) {
  const { data: positionData, isLoading } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: MultiMarketCPMMABI,
    functionName: 'userPositions',
    args: userAddress ? [BigInt(marketId), userAddress] : undefined,
    chainId: CHAIN_ID,
    query: { enabled: !!userAddress, staleTime: 120_000, gcTime: 600_000, refetchOnWindowFocus: false, retry: 1 },
  });

  const position: Position | undefined = positionData ? {
    yesShares: positionData[0],
    noShares: positionData[1],
  } : undefined;

  return {
    position,
    isLoading,
  };
}

export function useMarketStats(marketId: number) {
  const { market, prices, isLoading } = useMarket(marketId);
  
  if (!market || !prices || isLoading) {
    return {
      volume24h: 0,
      change24h: 0,
      openInterest: 0,
      spread: 0,
      yesPrice: 0,
      noPrice: 0,
      isLoading,
    };
  }

  // Convert prices from wei (1e6 basis) to percentage
  const yesPrice = Number(prices.yesPrice) / 1e4; // Convert to percentage (0-100)
  const noPrice = Number(prices.noPrice) / 1e4;
  
  // Calculate total volume as collateral pool
  const volume24h = Number(market.collateralPool) / 1e18; // Assuming 18 decimals for collateral
  
  // Calculate open interest as total pool value
  const openInterest = (Number(market.yesPool) + Number(market.noPool)) / 1e6;
  
  // Calculate spread (difference between yes and no prices)
  const spread = Math.abs(yesPrice - noPrice) / 100; // As decimal

  return {
    volume24h,
    change24h: 0, // Would need historical data
    openInterest,
    spread,
    yesPrice,
    noPrice,
    isLoading: false,
  };
}

// Minimal ERC20 ABI to read decimals
const ERC20_READ_ABI = [
  {
    name: 'decimals',
    type: 'function',
    stateMutability: 'view',
    inputs: [],
    outputs: [{ name: '', type: 'uint8' }],
  },
] as const;

export function useCollateralInfo() {
  const { data: collateralFromContract, isLoading: isCollateralLoading } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: MultiMarketCPMMABI,
    functionName: 'collateral',
    chainId: CHAIN_ID,
    query: { staleTime: 300_000, gcTime: 900_000, refetchOnWindowFocus: false, retry: 1 },
  });
  const collateralAddress = (COLLATERAL_OVERRIDE ?? collateralFromContract) as `0x${string}` | undefined;

  const { data: tokenDecimals, isLoading: isDecimalsLoading } = useReadContract({
    address: collateralAddress,
    abi: ERC20_READ_ABI,
    functionName: 'decimals',
    chainId: CHAIN_ID,
    query: { enabled: !!collateralAddress, staleTime: 300_000, gcTime: 900_000, refetchOnWindowFocus: false, retry: 1 },
  });
  return {
    collateralAddress,
    decimals: tokenDecimals ?? 18,
    isLoading: isCollateralLoading || isDecimalsLoading,
  };
}