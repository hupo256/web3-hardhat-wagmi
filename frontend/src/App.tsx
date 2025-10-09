import "./App.css";
import { useAccount, useReadContract, useWriteContract } from "wagmi";
import counterMeta from "./contracts/Counter.json";
import { formatEther } from "viem";
import { ConnectButton } from "@rainbow-me/rainbowkit";

const CONTRACT_ADDRESS = (counterMeta as any).address as `0x${string}`;
const ABI = (counterMeta as any).abi;

function App() {
  const { address, isConnected } = useAccount();
  const {
    data: current,
    refetch,
    isLoading: loadingRead,
  } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: ABI,
    functionName: "current",
  });
  const { writeContractAsync, isPending } = useWriteContract();

  return (
    <>
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <ConnectButton />
      </div>
      <h1>Counter DApp</h1>
      <p>合约地址: {CONTRACT_ADDRESS}</p>
      <p>账户: {isConnected ? address : "未连接（使用 Hardhat 本地区块链）"}</p>
      <div className="card" style={{ display: "flex", gap: 12 }}>
        <button onClick={() => refetch()} disabled={loadingRead}>
          读取 current
        </button>
        <span>当前值: {current?.toString?.() ?? "..."}</span>
        <button
          disabled={isPending}
          onClick={async () => {
            await writeContractAsync({
              address: CONTRACT_ADDRESS,
              abi: ABI,
              functionName: "increment",
            });
            await refetch();
          }}
        >
          increment
        </button>
        <button
          disabled={isPending}
          onClick={async () => {
            await writeContractAsync({
              address: CONTRACT_ADDRESS,
              abi: ABI,
              functionName: "decrement",
            });
            await refetch();
          }}
        >
          decrement
        </button>
        <button
          disabled={isPending}
          onClick={async () => {
            await writeContractAsync({
              address: CONTRACT_ADDRESS,
              abi: ABI,
              functionName: "reset",
            });
            await refetch();
          }}
        >
          reset
        </button>
      </div>
    </>
  );
}

export default App;
