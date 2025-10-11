// test/ethcounter-test.js
const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("ETHCounter", function () {
  let ethCounter;
  let owner;
  let addr1;
  let addr2;

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();
    const ETHCounter = await ethers.getContractFactory("ETHCounter");
    ethCounter = await ETHCounter.deploy();
    await ethCounter.waitForDeployment();
  });

  describe("Counter Functions", function () {
    it("Should start with a count of 0", async function () {
      expect(await ethCounter.current()).to.equal(0);
    });

    it("Should increment the counter", async function () {
      await ethCounter.increment();
      expect(await ethCounter.current()).to.equal(1);

      await ethCounter.increment();
      expect(await ethCounter.current()).to.equal(2);
    });

    it("Should decrement the counter", async function () {
      await ethCounter.increment();
      await ethCounter.increment();
      expect(await ethCounter.current()).to.equal(2);

      await ethCounter.decrement();
      expect(await ethCounter.current()).to.equal(1);
    });

    it("Should fail to decrement below zero", async function () {
      await expect(ethCounter.decrement()).to.be.revertedWith("Counter: below zero");
    });

    it("Should reset the counter", async function () {
      await ethCounter.increment();
      await ethCounter.increment();
      expect(await ethCounter.current()).to.equal(2);

      await ethCounter.reset();
      expect(await ethCounter.current()).to.equal(0);
    });
  });

  describe("ETH Functions", function () {
    it("Should allow setting ETH balance manually", async function () {
      await ethCounter.setETHBalance(owner.address, ethers.parseEther("500"));
      const balance = await ethCounter.ethBalances(owner.address);
      expect(balance).to.equal(ethers.parseEther("500"));
    });

    it("Should receive ETH via receive function", async function () {
      const sendAmount = ethers.parseEther("10");
      await addr1.sendTransaction({
        to: await ethCounter.getAddress(),
        value: sendAmount,
      });

      const balance = await ethCounter.ethBalances(addr1.address);
      expect(balance).to.equal(sendAmount);
    });

    it("Should allow ETH withdrawal", async function () {
      // 先给账户设置余额
      const initialAmount = ethers.parseEther("100");
      await ethCounter.setETHBalance(addr1.address, initialAmount);

      // 提现
      const withdrawAmount = ethers.parseEther("50");
      await ethCounter.connect(addr1).withdrawETH(withdrawAmount);

      // 检查余额
      const remainingBalance = await ethCounter.ethBalances(addr1.address);
      expect(remainingBalance).to.equal(initialAmount - withdrawAmount);
    });

    it("Should reject withdrawal with insufficient balance", async function () {
      // 尝试提现超过余额的数量
      await expect(ethCounter.connect(addr1).withdrawETH(ethers.parseEther("1"))).to.be.revertedWith("Insufficient balance");
    });
  });

  describe("Events", function () {
    it("Should emit increment event", async function () {
      await expect(ethCounter.increment()).to.emit(ethCounter, "Increment").withArgs(owner.address, 1);
    });

    it("Should emit decrement event", async function () {
      await ethCounter.increment();
      await expect(ethCounter.decrement()).to.emit(ethCounter, "Decrement").withArgs(owner.address, 0);
    });

    it("Should emit reset event", async function () {
      await ethCounter.increment();
      await expect(ethCounter.reset()).to.emit(ethCounter, "Reset").withArgs(owner.address);
    });

    it("Should emit ETHReceived event", async function () {
      const amount = ethers.parseEther("5");
      await expect(
        addr1.sendTransaction({
          to: await ethCounter.getAddress(),
          value: amount,
        }),
      )
        .to.emit(ethCounter, "ETHReceived")
        .withArgs(addr1.address, amount);
    });

    it("Should emit ETHWithdrawn event", async function () {
      // 设置余额
      const amount = ethers.parseEther("10");
      await ethCounter.setETHBalance(addr1.address, amount);

      // 提现
      await expect(ethCounter.connect(addr1).withdrawETH(amount)).to.emit(ethCounter, "ETHWithdrawn").withArgs(addr1.address, amount);
    });
  });
});
