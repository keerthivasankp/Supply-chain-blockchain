// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

// MedicineSupplyChain stores and tracks medicine movement information.
contract MedicineSupplyChain {
    // Medicine represents a single medicine batch/item tracked in the system.
    struct Medicine {
        uint256 medicineId;
        string medicineName;
        string manufacturer;
        string currentLocation;
        string status;
    }

    // medicines maps medicine ID to its stored details.
    mapping(uint256 => Medicine) private medicines;

    // medicineExists tracks whether a medicine ID has been created.
    mapping(uint256 => bool) private medicineExists;

    // MedicineAdded is emitted when a medicine is first registered.
    event MedicineAdded(
        uint256 indexed medicineId,
        string medicineName,
        string manufacturer,
        string currentLocation,
        string status
    );

    // LocationUpdated is emitted when medicine location/status changes.
    event LocationUpdated(
        uint256 indexed medicineId,
        string currentLocation,
        string status
    );

    // addMedicine registers a new medicine entry in the blockchain state.
    function addMedicine(
        uint256 _medicineId,
        string memory _medicineName,
        string memory _manufacturer,
        string memory _currentLocation,
        string memory _status
    ) public {
        // Prevent duplicate IDs to keep each medicine uniquely identifiable.
        require(!medicineExists[_medicineId], "Medicine ID already exists");

        medicines[_medicineId] = Medicine({
            medicineId: _medicineId,
            medicineName: _medicineName,
            manufacturer: _manufacturer,
            currentLocation: _currentLocation,
            status: _status
        });

        medicineExists[_medicineId] = true;

        emit MedicineAdded(
            _medicineId,
            _medicineName,
            _manufacturer,
            _currentLocation,
            _status
        );
    }

    // updateLocation updates the latest location and status for a medicine.
    function updateLocation(
        uint256 _medicineId,
        string memory _newLocation,
        string memory _newStatus
    ) public {
        // Ensure only registered medicines can be updated.
        require(medicineExists[_medicineId], "Medicine ID does not exist");

        medicines[_medicineId].currentLocation = _newLocation;
        medicines[_medicineId].status = _newStatus;

        emit LocationUpdated(_medicineId, _newLocation, _newStatus);
    }

    // getMedicineDetails returns all stored fields for a medicine ID.
    function getMedicineDetails(
        uint256 _medicineId
    )
        public
        view
        returns (
            uint256 medicineId,
            string memory medicineName,
            string memory manufacturer,
            string memory currentLocation,
            string memory status
        )
    {
        // Reject queries for unknown IDs so callers get clear feedback.
        require(medicineExists[_medicineId], "Medicine ID does not exist");

        Medicine memory med = medicines[_medicineId];
        return (
            med.medicineId,
            med.medicineName,
            med.manufacturer,
            med.currentLocation,
            med.status
        );
    }
}
