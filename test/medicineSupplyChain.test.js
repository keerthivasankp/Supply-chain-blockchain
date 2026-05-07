// Load the deployed contract abstraction managed by Truffle.
const MedicineSupplyChain = artifacts.require("MedicineSupplyChain");

contract("MedicineSupplyChain", (accounts) => {
  // Reuse a medicine ID for positive and negative test scenarios.
  const medicineId = 1;

  it("adds a medicine and fetches full details", async () => {
    const instance = await MedicineSupplyChain.deployed();

    // Add a medicine with initial supply-chain information.
    await instance.addMedicine(
      medicineId,
      "Paracetamol 500mg",
      "ABC Pharma",
      "Factory Warehouse",
      "Manufactured",
      { from: accounts[0] }
    );

    // Read medicine details and verify every stored field.
    const result = await instance.getMedicineDetails(medicineId);

    assert.equal(result.medicineId.toNumber(), medicineId, "Incorrect medicine ID");
    assert.equal(result.medicineName, "Paracetamol 500mg", "Incorrect medicine name");
    assert.equal(result.manufacturer, "ABC Pharma", "Incorrect manufacturer");
    assert.equal(result.currentLocation, "Factory Warehouse", "Incorrect location");
    assert.equal(result.status, "Manufactured", "Incorrect status");
  });

  it("updates medicine location and status", async () => {
    const instance = await MedicineSupplyChain.deployed();

    // Update the tracked movement of the same medicine.
    await instance.updateLocation(medicineId, "Distributor Hub", "In Transit", {
      from: accounts[1],
    });

    // Confirm that location and status changed on-chain.
    const result = await instance.getMedicineDetails(medicineId);
    assert.equal(result.currentLocation, "Distributor Hub", "Location not updated");
    assert.equal(result.status, "In Transit", "Status not updated");
  });

  it("rejects duplicate medicine IDs", async () => {
    const instance = await MedicineSupplyChain.deployed();

    try {
      // This should fail because medicineId already exists.
      await instance.addMedicine(
        medicineId,
        "Duplicate",
        "XYZ Pharma",
        "Some Location",
        "Manufactured",
        { from: accounts[0] }
      );
      assert.fail("Expected revert for duplicate medicine ID");
    } catch (error) {
      assert(
        error.message.includes("Medicine ID already exists"),
        "Unexpected error message"
      );
    }
  });

  it("rejects updates for unknown medicine IDs", async () => {
    const instance = await MedicineSupplyChain.deployed();

    try {
      // This should fail because ID 999 has not been created.
      await instance.updateLocation(999, "Retail Store", "Delivered", {
        from: accounts[2],
      });
      assert.fail("Expected revert for unknown medicine ID");
    } catch (error) {
      assert(
        error.message.includes("Medicine ID does not exist"),
        "Unexpected error message"
      );
    }
  });
});
