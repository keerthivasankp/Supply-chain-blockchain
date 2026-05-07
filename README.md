# Medicine Supply Chain Tracking (Ethereum + Truffle + Ganache)

A beginner-friendly blockchain lab project to track medicine movement using an Ethereum smart contract.

## Tech Stack

- Solidity (^0.8.0)
- Truffle
- Ganache (local blockchain)
- Node.js + npm

## Project Structure

- contracts/
  - MedicineSupplyChain.sol
  - Migrations.sol
- migrations/
  - 1_initial_migration.js
  - 2_deploy_medicine_supply_chain.js
- test/
  - medicineSupplyChain.test.js
- truffle-config.js
- package.json

## Smart Contract Features

The `MedicineSupplyChain` contract stores medicine details in:

- `struct Medicine`
  - medicine ID
  - medicine name
  - manufacturer
  - current location
  - status
- `mapping(uint => Medicine)`

Implemented functions:

- `addMedicine()`
- `updateLocation()`
- `getMedicineDetails()`

## Prerequisites

- Node.js 18+ (recommended in Codespaces)
- npm

## Run in GitHub Codespaces

Open two terminals in your Codespace.

### Terminal 1: Start Ganache

```bash
npm install
npm run ganache
```

Ganache runs locally at `http://127.0.0.1:7545`.

### Terminal 2: Compile, Deploy, and Test

```bash
npm run compile
npm run migrate
npm test
```

## Expected Workflow for Lab Experiment

1. Deploy contract to local Ganache blockchain.
2. Add medicine records using `addMedicine`.
3. Simulate movement by calling `updateLocation`.
4. Read traceable details using `getMedicineDetails`.
5. Validate behavior with provided Truffle tests.

## Useful Commands

```bash
npm run compile
npm run migrate
npm run reset
npm test
```

## Notes for Beginners

- Each medicine ID should be unique.
- Duplicate IDs are rejected by the contract.
- Updating a non-existing medicine ID is also rejected.
- All updates are stored on-chain and can be audited.

## License

MIT
