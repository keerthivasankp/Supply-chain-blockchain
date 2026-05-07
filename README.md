# Medicine Supply Chain Tracking System 💊📦

A beginner-friendly Ethereum blockchain project built with **Solidity**, **Truffle**, and **Ganache**. Created as an educational lab experiment for understanding Supply Chain Tracking.

## Features Let's Code
- **Add Medicine:** Register new medicines to the tracking system.
- **Update Location:** Keep track of the medicine's physical location & status throughout transit.
- **Get Details:** Fetch the latest verified data from the blockchain.

## Requirements
- Node.js installed
- GitHub Codespaces (or a standard local setup)

## How to Run This Project

1. **Install Dependencies:**
   Open a terminal and run:
   ```bash
   npm install
   ```

2. **Start the Local Blockchain (Ganache):**
   Open an additional terminal window and run:
   ```bash
   npx ganache
   ```
   *(Keep this terminal running in the background).*

3. **Deploy the Smart Contract:**
   In your original terminal, compile and deploy the contract using Truffle:
   ```bash
   npx truffle migrate
   ```

4. **Run Tests:**
   To verify the contract works properly on the blockchain:
   ```bash
   npx truffle test
   ```

## Project Structure
- `contracts/MedicineSupplyChain.sol`: The main Solidity Smart Contract.
- `migrations/1_deploy_contracts.js`: Script to deploy the contract onto the network.
- `test/MedicineSupplyChain.test.js`: JavaScript tests validating contract functionality.
- `truffle-config.js`: Truffle network config (connects to Ganache on port 8545).
