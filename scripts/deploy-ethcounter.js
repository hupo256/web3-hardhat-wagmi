// scripts/deploy-ethcounter.js
const { ethers } = require("hardhat");

async function main() {
  console.log("Deploying ETHCounter contract...");

  // 获取合约工厂
  const ETHCounter = await ethers.getContractFactory("ETHCounter");

  // 部署合约
  const ethCounter = await ETHCounter.deploy();

  await ethCounter.waitForDeployment();

  const contractAddress = await ethCounter.getAddress();
  console.log("ETHCounter deployed to:", contractAddress);

  // 验证初始状态
  const initialValue = await ethCounter.current();
  console.log("Initial counter value:", initialValue.toString());
  console.log("Initial contract ETH balance:", ethers.formatEther(await ethCounter.getContractBalance()), "ETH");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
