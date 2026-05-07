// Import the smart contract
const MedicineSupplyChain = artifacts.require("MedicineSupplyChain");

module.exports = function (deployer) {
  // Deploy the contract to the blockchain
  deployer.deploy(MedicineSupplyChain);
};
