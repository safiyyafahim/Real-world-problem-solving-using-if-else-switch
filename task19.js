// 19. Construction Project Material Management

console.log("19. Construction Project Material Management");

let materialType = "Cement";
let quantity = 100;
let supplierVerified = true;
let qualityApproved = true;
let vehicleAvailable = true;
let urgentDelivery = true;
let managerApproval = true;

let pricePerUnit = 0;
let totalCost = 0;

switch (materialType) {
    case "Cement":
        pricePerUnit = 2500;
        break;

    case "Steel":
        pricePerUnit = 5000;
        break;

    case "Sand":
        pricePerUnit = 1500;
        break;

    case "Bricks":
        pricePerUnit = 50;
        break;

    default:
        console.log("Invalid material type");
}

if (materialType == "Cement" || materialType == "Steel" || materialType == "Sand" || materialType == "Bricks") {

    if (quantity <= 0) {
        console.log("Invalid material quantity");
    } 
    else if (supplierVerified == false) {
        console.log("Order Rejected: Supplier not verified");
    } 
    else if (qualityApproved == false) {
        console.log("Order Rejected: Quality certificate not approved");
    } 
    else if (vehicleAvailable == false) {
        console.log("Order Rejected: Delivery vehicle unavailable");
    } 
    else if (managerApproval == false) {
        console.log("Order Rejected: Project manager approval required");
    } 
    else {
        totalCost = pricePerUnit * quantity;

        if (urgentDelivery) {
            totalCost = totalCost + (totalCost * 0.15);
        }

        console.log("Material Order Confirmed");
        console.log("Total Cost: Rs.", totalCost);
    }
}