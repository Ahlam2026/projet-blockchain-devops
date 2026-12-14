const { ethers } = require("hardhat");

async function main() {
  const address = process.env.CONTRACT_ADDRESS;
  const c = await ethers.getContractAt("SimpleStorage", address);
  const tx = await c.set(42);
  await tx.wait();
  console.log("set(42) envoyé, valeur lue :", (await c.get()).toString());
}

main().catch((e) => { console.error(e); process.exitCode = 1; });