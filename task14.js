// 14. Agricultural Crop Selling System

console.log("14. Agricultural Crop Selling System");

let cropType = "Rice";
let quantity = 100;
let grade = "A";
let highMoisture = true;
let lowDemand = false;

let pricePerKg = 0;
let totalAmount = 0;

switch (cropType) {
    case "Rice":
        pricePerKg = 100;
        break;

    case "Corn":
        pricePerKg = 80;
        break;

    case "Vegetables":
        pricePerKg = 60;
        break;

    default:
        console.log("Invalid crop type");
}

if (cropType == "Rice" || cropType == "Corn" || cropType == "Vegetables") {

    if (quantity <= 0) {
        console.log("Invalid quantity");
    } 
    else {
        totalAmount = pricePerKg * quantity;

        if (grade == "A") {
            totalAmount = totalAmount + (totalAmount * 0.20);
        } 
        else if (grade == "B") {
            totalAmount = totalAmount;
        } 
        else if (grade == "C") {
            totalAmount = totalAmount - (totalAmount * 0.20);
        } 
        else {
            console.log("Invalid grade");
        }

        if (grade == "A" || grade == "B" || grade == "C") {

            if (highMoisture) {
                totalAmount = totalAmount - (totalAmount * 0.05);
            }

            if (lowDemand) {
                totalAmount = totalAmount - (totalAmount * 0.10);
            }

            console.log("Final Amount Payable: Rs.", totalAmount);
        }
    }
}