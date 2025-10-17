import { writeFileSync, mkdirSync, readdirSync } from "fs";
import path from "path";
import { ethers } from "hardhat";

async function main() {
  const contractsDir = path.join(__dirname, "..", "contracts");
  const outDir = path.join(__dirname, "..", "frontend", "src", "contracts");
  mkdirSync(outDir, { recursive: true });

  // 只处理 .sol 文件
  const contractFiles = readdirSync(contractsDir).filter((f) => f.endsWith(".sol"));

  for (const file of contractFiles) {
    const contractName = file.replace(/\.sol$/, "");
    try {
      const factory = await ethers.getContractFactory(contractName);
      const contract = await factory.deploy();
      await contract.waitForDeployment();
      const address = await contract.getAddress();
      console.log(`${contractName} deployed to:`, address);

      const artifactsPath = path.join(__dirname, "..", "artifacts", "contracts", file, `${contractName}.json`);
      const abi = require(artifactsPath).abi;
      const frontendMeta = { address, abi };
      writeFileSync(path.join(outDir, `${contractName}.json`), JSON.stringify(frontendMeta, null, 2), "utf-8");
      console.log(`Wrote frontend ABI at:`, path.join(outDir, `${contractName}.json`));
    } catch (err) {
      console.error(`Error deploying ${contractName}:`, err);
    }
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
