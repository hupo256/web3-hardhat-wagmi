import "./App.css";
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
              abi: ABI as readonly unknown[],
              functionName: "increment",
              args: [],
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
              abi: ABI as readonly unknown[],
              functionName: "decrement",
              args: [],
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
    </>
  );
}

export default App;
