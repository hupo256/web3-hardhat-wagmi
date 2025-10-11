// scripts/use-counter.js
const { ethers } = require("hardhat");

async function main() {
  // 替换为实际部署地址
  const counterAddress = "0x8626f6940E2eb28930eFb4CeF49B2d1F2C9C1199"; // 从部署输出获取

  // 连接到已部署的合约
  const Counter = await ethers.getContractFactory("Counter");
  const counter = Counter.attach(counterAddress);

  console.log("Connected to Counter at:", counterAddress);

  // 监听事件
  console.log("Listening for events...");
  counter.on("Increment", (caller, newValue) => {
    console.log(`Increment event: caller=${caller}, new value=${newValue}`);
  });

  counter.on("Decrement", (caller, newValue) => {
    console.log(`Decrement event: caller=${caller}, new value=${newValue}`);
  });

  counter.on("Reset", (caller) => {
    console.log(`Reset event: caller=${caller}`);
  });

  // 执行操作
  console.log("Current value:", (await counter.current()).toString());

  console.log("Press Ctrl+C to stop listening for events");

  // 保持程序运行以监听事件
  await new Promise(() => {});
}

// 如果直接运行此脚本，则执行main函数
if (require.main === module) {
  main().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}

module.exports = main;
