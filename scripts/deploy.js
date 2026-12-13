const { ethers } = require("hardhat");

async function main() {
  const c = await ethers.deployContract("SimpleStorage");
  await c.waitForDeployment();
  console.log("Contrat déployé à l'adresse :", await c.getAddress());
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});