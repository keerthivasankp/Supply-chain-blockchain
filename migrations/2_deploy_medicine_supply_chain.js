// Deploy the MedicineSupplyChain contract to the selected network.
const MedicineSupplyChain = artifacts.require("MedicineSupplyChain");

module.exports = function (deployer) {
  deployer.deploy(MedicineSupplyChain);
};
