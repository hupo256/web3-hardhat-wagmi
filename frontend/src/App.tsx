import { useAccount, useReadContract, useWriteContract } from "wagmi";
import counterMeta from "./contracts/Counter.json";
import { ConnectButton } from "@rainbow-me/rainbowkit";

const CONTRACT_ADDRESS = (counterMeta as { address: `0x${string}` }).address;
const ABI = (counterMeta as { abi: unknown }).abi;

function App() {
  const { address, isConnected } = useAccount();
  const {
    data: current,
    refetch,
    isLoading: loadingRead,
  } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: ABI as readonly unknown[],
    functionName: "current",
  });
  const { writeContractAsync, isPending } = useWriteContract();

  return (
    <div className="mx-auto max-w-5xl p-6">
      <div className="flex justify-end">
        <ConnectButton />
      </div>

      <h1 className="mt-6 text-center text-3xl font-semibold tracking-tight">
        Counter DApp
      </h1>
      <div className="mt-4 space-y-1 text-center text-sm text-neutral-600">
        <p>
          合约地址:{" "}
          <span className="font-mono text-neutral-800">{CONTRACT_ADDRESS}</span>
        </p>
        <p>
          账户:{" "}
          {isConnected ? (
            <span className="font-mono text-emerald-600">{address}</span>
          ) : (
            <span className="text-neutral-500">
              未连接（使用 Hardhat 本地区块链）
            </span>
          )}
        </p>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3 rounded-xl border border-neutral-200 bg-white/60 p-6 shadow-sm backdrop-blur">
        <button
          className="inline-flex items-center justify-center rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-800 hover:bg-neutral-50 disabled:cursor-not-allowed disabled:opacity-60"
          onClick={() => refetch()}
          disabled={loadingRead}
        >
          读取 current
        </button>

        <span className="px-3 text-base font-medium text-neutral-800">
          当前值: {current?.toString?.() ?? "..."}
        </span>

        <button
          className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={isPending}
          onClick={async () => {
            await writeContractAsync({
              address: CONTRACT_ADDRESS,
              abi: ABI as readonly unknown[],
              functionName: "increment",
              args: [],
            });
            await refetch();
          }}
        >
          add ++
        </button>

        <button
          className="inline-flex items-center justify-center rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={isPending}
          onClick={async () => {
            await writeContractAsync({
              address: CONTRACT_ADDRESS,
              abi: ABI as readonly unknown[],
              functionName: "decrement",
              args: [],
            });
            await refetch();
          }}
        >
          minus --
        </button>

        <button
          className="inline-flex items-center justify-center rounded-lg bg-neutral-800 px-4 py-2 text-sm font-semibold text-white hover:bg-neutral-900 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={isPending}
          onClick={async () => {
            await writeContractAsync({
              address: CONTRACT_ADDRESS,
              abi: ABI as readonly unknown[],
              functionName: "reset",
              args: [],
            });
            await refetch();
          }}
        >
          reset
        </button>
      </div>
    </div>
  );
}

export default App;
