import { writeFileSync, mkdirSync } from "fs";
import path from "path";
import { ethers } from "hardhat";

async function main() {
  const Counter = await ethers.getContractFactory("SimpleStorage");
  const counter = await Counter.deploy();
  await counter.waitForDeployment();

  const address = await counter.getAddress();
  console.log("Counter deployed to:", address);

  const artifactsPath = path.join(__dirname, "..", "artifacts", "contracts", "SimpleStorage.sol", "SimpleStorage.json");
  const outDir = path.join(__dirname, "..", "frontend", "src", "contracts");
  mkdirSync(outDir, { recursive: true });

  const frontendMeta = {
    address,
    // Keep only the ABI needed by frontend
    abi: require(artifactsPath).abi,
  };

  writeFileSync(path.join(outDir, "SimpleStorage.json"), JSON.stringify(frontendMeta, null, 2), "utf-8");
  console.log("Wrote frontend ABI at:", path.join(outDir, "SimpleStorage.json"));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
