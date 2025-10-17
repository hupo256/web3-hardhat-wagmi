import { createConfig, type Config, webSocket } from "wagmi";
import { type Chain } from "viem";

// anvil chain definition
const anvil = {
  id: 31337,
  name: "Anvil",
  nativeCurrency: {
    name: "Ether",
    symbol: "ETH",
    decimals: 18,
  },
  rpcUrls: {
    default: { http: ["http://127.0.0.1:8545"] },
    public: { http: ["http://127.0.0.1:8545"] },
  },
  blockExplorers: {
    default: { name: "Blockscout", url: "https://blockscout.com" },
  },
} satisfies Chain;

// Wagmi config with WebSocket transport for Anvil
export const config: Config = createConfig({
  chains: [anvil],
  transports: {
    [anvil.id]: webSocket("ws://127.0.0.1:8545"),
  },
});

declare module "wagmi" {
  interface Register {
    config: Config;
  }
}
