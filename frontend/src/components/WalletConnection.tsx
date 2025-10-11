// src/components/WalletConnection.tsx
import { useAccount } from "wagmi";
import { ConnectButton } from "@rainbow-me/rainbowkit";

export default function WalletConnection() {
  const { address, isConnected, chain } = useAccount();

  return (
    <div className="mb-6">
      <ConnectButton />

      {isConnected && (
        <div className="mt-2 rounded-lg border border-blue-200 bg-blue-50 p-3">
          <p className="text-sm text-blue-800">
            <strong>已连接:</strong> {address?.slice(0, 6)}...{address?.slice(-4)}
          </p>
          <p className="text-xs text-blue-600">
            网络: {chain?.name} (ID: {chain?.id})
          </p>
        </div>
      )}
    </div>
  );
}
