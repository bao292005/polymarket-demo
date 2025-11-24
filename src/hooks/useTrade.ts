import { useWriteContract, useWaitForTransactionReceipt, usePublicClient } from 'wagmi';
import { parseUnits } from 'viem';
import { MultiMarketCPMMABI } from '@/lib/contracts/MultiMarketCPMM';

const CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_MULTIMARKET_CONTRACT_ADDRESS as `0x${string}`;
const CHAIN_ID = Number(process.env.NEXT_PUBLIC_CHAIN_ID) || 11155111; // default Sepolia

export function useTrade() {
  const { 
    writeContract, 
    writeContractAsync,
    data: hash, 
    isPending: isWritePending, 
    error: writeError 
  } = useWriteContract();
  const publicClient = usePublicClient();

  const { 
    isLoading: isConfirming, 
    isSuccess: isConfirmed,
    error: confirmError 
  } = useWaitForTransactionReceipt({
    hash,
  });

  const buyShares = async (marketId: number, outcomeYes: boolean, amount: string, decimals: number): Promise<`0x${string}` | undefined> => {
    try {
      console.log('=== BUY SHARES DEBUG ===');
      console.log('Raw amount:', amount);
      console.log('Decimals:', decimals);
      
      const amountWei = parseUnits(amount, decimals);
      console.log('Parsed amountWei:', amountWei.toString());
      
      const txHash = await writeContractAsync({
        address: CONTRACT_ADDRESS,
        abi: MultiMarketCPMMABI,
        functionName: 'buy',
        args: [BigInt(marketId), outcomeYes, amountWei],
        chainId: CHAIN_ID,
      });
      if (publicClient && txHash) {
        await publicClient.waitForTransactionReceipt({ hash: txHash });
      }
      return txHash;
    } catch (error) {
      console.error('Error buying shares:', error);
      throw error;
    }
  };

  const claimWinnings = async (marketId: number) => {
    try {
      await writeContractAsync({
        address: CONTRACT_ADDRESS,
        abi: MultiMarketCPMMABI,
        functionName: 'claim',
        args: [BigInt(marketId)],
        chainId: CHAIN_ID,
      });
    } catch (error) {
      console.error('Error claiming winnings:', error);
      throw error;
    }
  };

  return {
    buyShares,
    claimWinnings,
    isLoading: isWritePending || isConfirming,
    isSuccess: isConfirmed,
    error: writeError || confirmError,
    hash,
  };
}

export function useApproveCollateral() {
  const { 
    writeContract, 
    writeContractAsync,
    data: hash, 
    isPending: isWritePending, 
    error: writeError 
  } = useWriteContract();
  const publicClient = usePublicClient();

  const { 
    isLoading: isConfirming, 
    isSuccess: isConfirmed,
    error: confirmError 
  } = useWaitForTransactionReceipt({
    hash,
  });

  // ERC20 ABI for approve function
  const ERC20_ABI = [
    {
      name: 'approve',
      type: 'function',
      stateMutability: 'nonpayable',
      inputs: [
        { name: 'spender', type: 'address' },
        { name: 'amount', type: 'uint256' },
      ],
      outputs: [{ name: '', type: 'bool' }],
    },
  ] as const;

  const approveCollateral = async (collateralAddress: `0x${string}`, amount: string, decimals: number) => {
    try {
      console.log('=== APPROVE COLLATERAL DEBUG ===');
      console.log('Raw amount:', amount);
      console.log('Decimals:', decimals);
      
      const amountWei = parseUnits(amount, decimals);
      console.log('Parsed amountWei for approval:', amountWei.toString());
      
      const txHash = await writeContractAsync({
        address: collateralAddress,
        abi: ERC20_ABI,
        functionName: 'approve',
        args: [CONTRACT_ADDRESS, amountWei],
        chainId: CHAIN_ID,
      });
      if (publicClient && txHash) {
        await publicClient.waitForTransactionReceipt({ hash: txHash });
      }
    } catch (error) {
      console.error('Error approving collateral:', error);
      throw error;
    }
  };

  return {
    approveCollateral,
    isLoading: isWritePending || isConfirming,
    isSuccess: isConfirmed,
    error: writeError || confirmError,
    hash,
  };
}