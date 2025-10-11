// scripts/fund-account.js
const { ethers } = require("hardhat");

async function main() {
  const [owner] = await ethers.getSigners();

  // 目标账户地址（您可以修改为任何您想要充值的地址）
  const targetAddress = "0xC04033F77D16197B936026adf58b97F2123b8828";
  const targetAddress1 = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

  // 发送 700 ETH
  const amount = ethers.parseEther("700");

  console.log(`Sending ${ethers.formatEther(amount)} ETH to ${targetAddress}`);

  const tx = await owner.sendTransaction({
    to: targetAddress,
    value: amount,
  });

  const tx1 = await owner.sendTransaction({
    to: targetAddress1,
    value: amount,
  });

  await tx.wait();
  await tx1.wait();

  console.log("Transaction successful!");
  console.log("Transaction hash:", tx.hash);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
