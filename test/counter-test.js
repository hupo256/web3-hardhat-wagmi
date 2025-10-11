// test/counter-test.js
const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Counter", function () {
  let counter;
  let owner;
  let addr1;
  let addr2;

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();
    const Counter = await ethers.getContractFactory("Counter");
    counter = await Counter.deploy();
    await counter.waitForDeployment();
  });

  describe("Deployment", function () {
    it("Should start with a count of 0", async function () {
      expect(await counter.current()).to.equal(0);
    });
  });

  describe("Transactions", function () {
    it("Should increment the counter", async function () {
      await counter.increment();
      expect(await counter.current()).to.equal(1);

      await counter.increment();
      expect(await counter.current()).to.equal(2);
    });

    it("Should decrement the counter", async function () {
      await counter.increment();
      await counter.increment();
      expect(await counter.current()).to.equal(2);

      await counter.decrement();
      expect(await counter.current()).to.equal(1);
    });

    it("Should fail to decrement below zero", async function () {
      await expect(counter.decrement()).to.be.revertedWith("Counter: below zero");
    });

    it("Should reset the counter", async function () {
      await counter.increment();
      await counter.increment();
      expect(await counter.current()).to.equal(2);

      await counter.reset();
      expect(await counter.current()).to.equal(0);
    });
  });

  describe("Events", function () {
    it("Should emit an event on increment", async function () {
      await expect(counter.increment()).to.emit(counter, "Increment").withArgs(owner.address, 1);
    });

    it("Should emit an event on decrement", async function () {
      await counter.increment();
      await expect(counter.decrement()).to.emit(counter, "Decrement").withArgs(owner.address, 0);
    });

    it("Should emit an event on reset", async function () {
      await counter.increment();
      await expect(counter.reset()).to.emit(counter, "Reset").withArgs(owner.address);
    });
  });
});
