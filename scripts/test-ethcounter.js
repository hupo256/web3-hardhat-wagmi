// scripts/test-ethcounter.js
const { ethers } = require("hardhat");

async function main() {
  // 获取签名者
  const [owner, addr1, addr2] = await ethers.getSigners();

  console.log("Using accounts:");
  console.log("Owner:", owner.address);
  console.log("Account 1:", addr1.address);
  console.log("Account 2:", addr2.address);

  // 部署合约
  console.log("\nDeploying ETHCounter...");
  const ETHCounter = await ethers.getContractFactory("ETHCounter");
  const ethCounter = await ETHCounter.deploy();
  await ethCounter.waitForDeployment();

  const contractAddress = await ethCounter.getAddress();
  console.log("ETHCounter deployed to:", contractAddress);

  // 测试计数器功能
  console.log("\n=== Testing Counter Functions ===");
  let count = await ethCounter.current();
  console.log("Initial counter value:", count.toString());

  // 增加计数
  console.log("Incrementing counter...");
  let tx = await ethCounter.increment();
  await tx.wait();
  count = await ethCounter.current();
  console.log("Counter after increment:", count.toString());

  // 再次增加
  console.log("Incrementing counter again...");
  tx = await ethCounter.increment();
  await tx.wait();
  count = await ethCounter.current();
  console.log("Counter after second increment:", count.toString());

  // 减少计数
  console.log("Decrementing counter...");
  tx = await ethCounter.decrement();
  await tx.wait();
  count = await ethCounter.current();
  console.log("Counter after decrement:", count.toString());

  // 重置计数
  console.log("Resetting counter...");
  tx = await ethCounter.reset();
  await tx.wait();
  count = await ethCounter.current();
  console.log("Counter after reset:", count.toString());

  // 测试ETH功能
  console.log("\n=== Testing ETH Functions ===");
  console.log("Initial contract ETH balance:", ethers.formatEther(await ethCounter.getContractBalance()), "ETH");

  // 手动设置账户ETH余额为500 ETH（仅用于演示）
  console.log("Setting owner's ETH balance to 500 ETH...");
  tx = await ethCounter.setETHBalance(owner.address, ethers.parseEther("500"));
  await tx.wait();

  let ownerBalance = await ethCounter.ethBalances(owner.address);
  console.log("Owner's recorded ETH balance:", ethers.formatEther(ownerBalance), "ETH");

  // 模拟发送ETH到合约
  console.log("Sending 10 ETH to contract from addr1...");
  tx = await addr1.sendTransaction({
    to: contractAddress,
    value: ethers.parseEther("10"),
  });
  await tx.wait();

  console.log("Contract actual ETH balance:", ethers.formatEther(await ethCounter.getContractBalance()), "ETH");

  let addr1Balance = await ethCounter.ethBalances(addr1.address);
  console.log("Addr1's recorded ETH balance:", ethers.formatEther(addr1Balance), "ETH");

  // 测试提现功能
  console.log("Withdrawing 5 ETH from addr1...");
  tx = await ethCounter.connect(addr1).withdrawETH(ethers.parseEther("5"));
  await tx.wait();

  addr1Balance = await ethCounter.ethBalances(addr1.address);
  console.log("Addr1's ETH balance after withdrawal:", ethers.formatEther(addr1Balance), "ETH");
  console.log("Contract actual ETH balance after withdrawal:", ethers.formatEther(await ethCounter.getContractBalance()), "ETH");

  console.log("\n=== All tests completed ===");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
