// scripts/verify-contract.js
const { ethers } = require("hardhat");

async function main() {
  // 读取合约信息
  const contractPath = require("path").join(__dirname, "..", "frontend", "src", "contracts", "Counter.json");
  let contractData;

  try {
    contractData = require(contractPath);
  } catch (error) {
    console.log("Error reading Counter.json:", error.message);
    return;
  }

  const contractAddress = contractData.address;
  const abi = contractData.abi;

  console.log("Verifying contract at address:", contractAddress);

  if (!contractAddress) {
    console.log("No contract address found in Counter.json");
    return;
  }

  if (!abi) {
    console.log("No ABI found in Counter.json");
    return;
  }

  // 检查地址是否是有效的合约地址
  const code = await ethers.provider.getCode(contractAddress);
  if (code === "0x") {
    console.log("ERROR: No contract code found at address. This might not be a contract address.");
    return;
  }

  console.log("Contract code exists at address");

  // 确保 ABI 是正确的格式
  let contractAbi;
  if (typeof abi === "string") {
    try {
      contractAbi = JSON.parse(abi);
    } catch (e) {
      console.log("Error parsing ABI string:", e.message);
      return;
    }
  } else {
    contractAbi = abi;
  }

  // 验证 ABI 格式
  if (!Array.isArray(contractAbi)) {
    console.log("ABI is not an array");
    return;
  }

  console.log("ABI contains", contractAbi.length, "elements");

  // 创建合约实例
  const [signer] = await ethers.getSigners();
  const counter = new ethers.Contract(contractAddress, contractAbi, signer);

  try {
    const currentValue = await counter.current();
    console.log("Successfully called current():", currentValue.toString());
  } catch (error) {
    console.log("Error calling current():", error.message);
    console.log("Available functions:", Object.keys(counter));
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
