import { useAccount, useReadContract, useWriteContract, useBalance } from "wagmi";
import counterMeta from "./contracts/Counter.json";
import WalletConnection from "./components/WalletConnection";
import { formatEther } from "viem";

const CONTRACT_ADDRESS = (counterMeta as { address: `0x${string}` }).address;
const ABI = (counterMeta as { abi: unknown }).abi;

export default function App() {
  const { address, isConnected, chain } = useAccount();
  const { data: balance } = useBalance({ address, chainId: 31337 });
  const { writeContractAsync, isPending, isError: isWriteError, error: writeError } = useWriteContract();
  const {
    data: current,
    refetch,
    isError,
    error,
  } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: ABI as readonly unknown[],
    functionName: "current",
    query: { enabled: isConnected && !!CONTRACT_ADDRESS },
  });
  const formattedBalance = balance?.value ? formatEther(balance.value) : "Loading...";

  function todoContractWrite(funKey: "increment" | "decrement" | "reset") {
    writeContractAsync({
      address: CONTRACT_ADDRESS,
      abi: ABI as readonly unknown[],
      functionName: funKey,
      args: [],
    })
      .then(() => {
        refetch();
      })
      .catch((err) => {
        console.error("Error incrementing:", err);
      });
  }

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

      <p className="py-3 text-base font-medium">当前值: {current ? current?.toString() : "未获取"}</p>
      <div className="flex flex-wrap items-center gap-2">
        <button
          className="rounded bg-blue-500 px-3 py-1 text-white hover:bg-blue-600 disabled:opacity-50"
          disabled={isPending || !isConnected}
          onClick={() => todoContractWrite("increment")}
        >
          add ++
        </button>

        <button
          className="rounded bg-orange-500 px-3 py-1 hover:bg-orange-600 disabled:opacity-50"
          disabled={isPending || !isConnected}
          onClick={() => todoContractWrite("decrement")}
        >
          minus --
        </button>

        <button
          className="rounded bg-red-500 px-3 py-1 hover:bg-red-600 disabled:opacity-50"
          disabled={isPending || !isConnected}
          onClick={() => todoContractWrite("reset")}
        >
          reset
        </button>
      </div>
    </div>
  );
}
