
// 6. Vehicle Service Center

console.log("6. Vehicle Service Center");

let vehicleType = "Car";
let engineProblem = true;
let sparePartsRequired = false;
let warrantyValid = true;

let serviceCost = 0;
let repairCost = 0;

switch (vehicleType) {
    case "Car":
        serviceCost = 5000;
        break;

    case "Bike":
        serviceCost = 2000;
        break;

    case "Van":
        serviceCost = 7000;
        break;

    default:
        console.log("Invalid vehicle type");
}

if (vehicleType == "Car" || vehicleType == "Bike" || vehicleType == "Van") {

    if (engineProblem == true) {
        repairCost = repairCost + 3000;
    }

    if (sparePartsRequired == true) {
        repairCost = repairCost + 2000;
    }

    serviceCost = serviceCost + repairCost;

    console.log("Service Cost: Rs.", serviceCost);

    if (warrantyValid == true) {
        console.log("Warranty is valid. Eligible repair charge of Rs.",repairCost ,"is waived.");
        console.log("Final Service Cost: Rs.", serviceCost - repairCost);
    }

    
}
