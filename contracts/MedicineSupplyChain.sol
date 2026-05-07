// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

// This contract tracks the supply chain of medicines
contract MedicineSupplyChain {
    
    // Struct to store medicine details
    struct Medicine {
        uint id;
        string name;
        string manufacturer;
        string currentLocation;
        string status;
    }

    // Mapping to store medicines by their assigned ID
    mapping(uint => Medicine) public medicines;

    // Counter to keep track of total number of medicines and automatically assign IDs
    uint public medicineCount = 0;

    // Function to add a brand new medicine to the supply chain
    function addMedicine(string memory _name, string memory _manufacturer, string memory _startLocation) public {
        medicineCount++; // Increment the counter for the new medicine ID
        
        // Add the new medicine to the mapping
        medicines[medicineCount] = Medicine(
            medicineCount,
            _name,
            _manufacturer,
            _startLocation,
            "Manufactured"
        );
    }

    // Function to update the location and status of an existing medicine
    function updateLocation(uint _id, string memory _newLocation, string memory _newStatus) public {
        require(_id > 0 && _id <= medicineCount, "Invalid medicine ID"); // Ensure the medicine exists
        
        medicines[_id].currentLocation = _newLocation;
        medicines[_id].status = _newStatus;
    }

    // Function to get the complete details of a specific medicine
    function getMedicineDetails(uint _id) public view returns (uint, string memory, string memory, string memory, string memory) {
        require(_id > 0 && _id <= medicineCount, "Invalid medicine ID"); // Ensure the medicine exists
        
        Medicine memory med = medicines[_id];
        return (med.id, med.name, med.manufacturer, med.currentLocation, med.status);
    }
}
