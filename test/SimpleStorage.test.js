const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("SimpleStorage", function () {
  it("stocke et renvoie une valeur", async function () {
    const c = await ethers.deployContract("SimpleStorage");
    await c.set(42);
    expect(await c.get()).to.equal(42n);
  });
});