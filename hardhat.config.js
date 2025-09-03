require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config(); // To load PRIVATE_KEY from .env file

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  defaultNetwork: "sepolia",
  networks: {
    hardhat: {},

    sepolia: {
      url: "https://rpc.sepolia.org", // You can use Infura, Alchemy, or public RPC like this
      accounts: [`0x${process.env.PRIVATE_KEY}`]
    }
  },
  solidity: {
    version: "0.8.9",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200
      }
    }
  }
};
