// Truffle configuration for local development with Ganache.
module.exports = {
  networks: {
    // development points to local Ganache instance in Codespaces.
    development: {
      host: "127.0.0.1",
      port: 7545,
      network_id: "*",
    },
  },

  // Compiler settings for Solidity contracts.
  compilers: {
    solc: {
      version: "0.8.20",
      settings: {
        optimizer: {
          enabled: true,
          runs: 200,
        },
      },
    },
  },
};
