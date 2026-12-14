require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

const rawKey = (process.env.PRIVATE_KEY || "").trim();
const privateKey = rawKey && !rawKey.startsWith("0x") ? "0x" + rawKey : rawKey;

module.exports = {
  solidity: "0.8.24",
  networks: {
    sepolia: {
      url: (process.env.SEPOLIA_RPC_URL || "https://ethereum-sepolia-rpc.publicnode.com").trim(),
      accounts: privateKey ? [privateKey] : [],
    },
  },
};