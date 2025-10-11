// scripts/check-deployment.js
const { ethers } = require("hardhat");

async function main() {
  // 获取已部署的合约地址
  const counterAddress = "YOUR_CONTRACT_ADDRESS_HERE"; // 替换为实际地址

  if (!counterAddress) {
    console.log("Please provide contract address");
    return;
  }

  const Counter = await ethers.getContractFactory("Counter");
  const counter = Counter.attach(counterAddress);

  console.log("Checking contract at:", counterAddress);

  try {
    const currentValue = await counter.current();
    console.log("Current value:", currentValue.toString());
    console.log("Contract is working correctly!");
  } catch (error) {
    console.error("Error calling contract:", error.message);
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
