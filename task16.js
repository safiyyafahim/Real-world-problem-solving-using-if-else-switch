// 16. Electricity Power Failure Management

console.log("16. Electricity Power Failure Management");

let faultType = "Transformer";
let affectedCustomers = 500;
let hospitalAffected = true;
let backupPowerAvailable = true;
let technicianAvailable = false;
let specialistAvailable = false;

if (hospitalAffected) {
    console.log("Priority: Highest");
} 
else if (affectedCustomers > 100) {
    console.log("Priority: High");
} 
else {
    console.log("Priority: Normal");
}

if (backupPowerAvailable) {
    console.log("Action: Provide temporary power supply");
}

if (technicianAvailable == false) {
    console.log("Action: Create maintenance request");
} 
else {
    switch (faultType) {
        case "Transformer":
                console.log("Action: Send specialist technician");
            break;

        case "Cable":
            console.log("Action: Send cable repair team");
            break;

        case "Meter":
            console.log("Action: Send technician to repair meter");
            break;

        default:
            console.log("Invalid fault type");
    }
}


console.log("Affected Customers:", affectedCustomers);
