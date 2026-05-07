// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

// Migrations is used by Truffle to keep track of deployed migrations.
contract Migrations {
    // owner stores the account that can execute restricted migration updates.
    address public owner;

    // lastCompletedMigration stores the latest migration number applied.
    uint256 public lastCompletedMigration;

    // onlyOwner restricts functions to the deployment owner.
    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this");
        _;
    }

    // Constructor sets the deploying account as owner.
    constructor() {
        owner = msg.sender;
    }

    // setCompleted records the latest completed migration number.
    function setCompleted(uint256 completed) public onlyOwner {
        lastCompletedMigration = completed;
    }
}
