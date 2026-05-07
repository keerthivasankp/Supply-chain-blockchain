const MedicineSupplyChain = artifacts.require("MedicineSupplyChain");

contract("MedicineSupplyChain", (accounts) => {
  let supplyChain;

  // Run this before the tests start
  before(async () => {
    supplyChain = await MedicineSupplyChain.deployed();
  });

  // Test 1: Check if the contract is deployed correctly
  it("should deploy the contract successfully", async () => {
    const address = supplyChain.address;
    assert.notEqual(address, 0x0, "Address should not be 0x0");
    assert.notEqual(address, "", "Address should not be empty");
    assert.notEqual(address, null, "Address should not be null");
    assert.notEqual(address, undefined, "Address should not be undefined");
  });

  // Test 2: Check adding a new medicine
  it("should add a new medicine", async () => {
    await supplyChain.addMedicine("Aspirin", "PharmaInc", "Factory A");
    const med = await supplyChain.medicines(1); // Get the first medicine

    assert.equal(med.id, 1, "ID should be 1");
    assert.equal(med.name, "Aspirin", "Name should match");
    assert.equal(med.manufacturer, "PharmaInc", "Manufacturer should match");
    assert.equal(med.currentLocation, "Factory A", "Location should match");
    assert.equal(med.status, "Manufactured", "Initial status should be 'Manufactured'");
  });

  // Test 3: Check updating a medicine's location
  it("should update medicine location and status", async () => {
    await supplyChain.updateLocation(1, "Warehouse B", "In Transit");
    const med = await supplyChain.medicines(1); // Get the updated medicine

    assert.equal(med.currentLocation, "Warehouse B", "Location should be updated");
    assert.equal(med.status, "In Transit", "Status should be updated");
  });

  // Test 4: Check fetching medicine details specifically
  it("should get complete medicine details", async () => {
    const result = await supplyChain.getMedicineDetails(1);
    
    assert.equal(result[0].toNumber(), 1, "ID should match");
    assert.equal(result[1], "Aspirin", "Name should match");
    assert.equal(result[2], "PharmaInc", "Manufacturer should match");
    assert.equal(result[3], "Warehouse B", "Location should match the updated value");
    assert.equal(result[4], "In Transit", "Status should match the updated value");
  });
});
