import { useAccount, useReadContract, useWriteContract, useBalance } from "wagmi";
import counterMeta from "./contracts/Counter.json";
import WalletConnection from "./components/WalletConnection";
import { formatEther } from "viem";

const CONTRACT_ADDRESS = (counterMeta as { address: `0x${string}` }).address;
const ABI = (counterMeta as { abi: unknown }).abi;

export default function App() {
  const { address, isConnected, chain } = useAccount();
  const { data: balance } = useBalance({ address, chainId: 31337 });
  const formattedBalance = balance?.value ? formatEther(balance.value) : "Loading...";

  const {
    data: current,
    refetch,
    isLoading: loadingRead,
    isError,
    error,
  } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: ABI as readonly unknown[],
    functionName: "current",
    // 添加条件，只有在连接时才执行
    query: {
      enabled: isConnected && !!CONTRACT_ADDRESS,
    },
  });

  console.log("Contract Debug Info:", {
    address: CONTRACT_ADDRESS,
    isConnected,
    chainId: chain?.id,
    current,
    isLoading: loadingRead,
    isError,
    error: error?.message,
  });

  const { writeContractAsync, isPending, isError: isWriteError, error: writeError } = useWriteContract();

  // 添加一个手动读取函数
  const handleReadCurrent = async () => {
    try {
      await refetch();
    } catch (err) {
      console.error("Error reading current value:", err);
    }
  };

  return (
    <div className="w-full px-4 py-8">
      <WalletConnection />
      <h1 className="mt-6 text-center text-3xl font-semibold tracking-tight">Deal With to Wallet</h1>

      <p>
        账户余额: <span className="font-mono">{formattedBalance}</span> ETH
      </p>

      {/* 错误显示 */}
      {isError && <div className="mt-2 rounded bg-red-100 p-2 text-red-700">Error reading contract: {error?.message}</div>}

      {isWriteError && <div className="mt-2 rounded bg-red-100 p-2 text-blue-700">Error writing contract: {writeError?.message}</div>}

      <div className="m-4 space-y-1 text-center text-sm text-neutral-600">
        <p>
          合约地址: <span className="font-mono text-neutral-800">{CONTRACT_ADDRESS}</span>
        </p>
        <p>
          账户:
          {isConnected && <span className="font-mono text-emerald-600">{address}</span>}
          {isConnected || <span className="text-neutral-500">未连接（使用 Hardhat 本地区块链）</span>}
        </p>
        <p>
          当前网络: <span className="font-mono">{chain?.name || "Unknown"}</span> (ID: {chain?.id})
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          className="rounded border bg-white px-3 py-1 text-neutral-600 hover:bg-neutral-100 disabled:opacity-50"
          onClick={handleReadCurrent}
          disabled={loadingRead || !isConnected}
        >
          {loadingRead ? "读取中..." : "读取 current"}
        </button>

        <span className="px-3 text-base font-medium text-neutral-800">
          当前值: {current !== undefined ? current?.toString() : "未获取"}
        </span>

        <button
          className="rounded bg-blue-500 px-3 py-1 text-white hover:bg-blue-600 disabled:opacity-50"
          disabled={isPending || !isConnected}
          onClick={async () => {
            try {
              await writeContractAsync({
                address: CONTRACT_ADDRESS,
                abi: ABI as readonly unknown[],
                functionName: "increment",
                args: [],
              });
              await refetch();
            } catch (err) {
              console.error("Error incrementing:", err);
            }
          }}
        >
          {isPending ? "执行中..." : "add ++"}
        </button>

        <button
          className="rounded bg-orange-500 px-3 py-1 text-white hover:bg-orange-600 disabled:opacity-50"
          disabled={isPending || !isConnected}
          onClick={async () => {
            try {
              await writeContractAsync({
                address: CONTRACT_ADDRESS,
                abi: ABI as readonly unknown[],
                functionName: "decrement",
                args: [],
              });
              await refetch();
            } catch (err) {
              console.error("Error decrementing:", err);
            }
          }}
        >
          {isPending ? "执行中..." : "minus --"}
        </button>

        <button
          className="rounded bg-red-500 px-3 py-1 text-white hover:bg-red-600 disabled:opacity-50"
          disabled={isPending || !isConnected}
          onClick={async () => {
            try {
              await writeContractAsync({
                address: CONTRACT_ADDRESS,
                abi: ABI as readonly unknown[],
                functionName: "reset",
                args: [],
              });
              await refetch();
            } catch (err) {
              console.error("Error resetting:", err);
            }
          }}
        >
          {isPending ? "执行中..." : "reset"}
        </button>
      </div>
    </div>
  );
}
