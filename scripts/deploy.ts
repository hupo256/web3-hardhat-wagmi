// 在部署合约时传递参数
// 不传参数时默认部署 Counter 合约
// 运行命令示例：
// file=SimpleStorage npx hardhat run scripts/deploy.ts --network localhost

import { writeFileSync, mkdirSync } from "fs";
import path from "path";
import { ethers } from "hardhat";

const myArg = process.env.file;
console.log("contractName:", myArg);
async function main() {
  const fileName = myArg || "Counter";
  const jsonName = `${fileName}.json`;
  const contractName = `${fileName}.sol`;
  const Counter = await ethers.getContractFactory(fileName);
  const counter = await Counter.deploy();
  await counter.waitForDeployment();

  const address = await counter.getAddress();
  console.log("Counter deployed to:", address);

  const artifactsPath = path.join(__dirname, "..", "artifacts", "contracts", contractName, jsonName);
  const outDir = path.join(__dirname, "..", "frontend", "src", "contracts");
  mkdirSync(outDir, { recursive: true });

  const frontendMeta = {
    address,
    abi: require(artifactsPath).abi,
  };

  writeFileSync(path.join(outDir, jsonName), JSON.stringify(frontendMeta, null, 2), "utf-8");
  console.log("Wrote frontend ABI at:", path.join(outDir, jsonName));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
