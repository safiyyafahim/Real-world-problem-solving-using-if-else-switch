// 17. Airport Baggage Check-in System

console.log("17. Airport Baggage Check-in System");

let ticketValid = true;
let passportVerified = true;
let flightType = "International";
let baggageWeight = 35;
let prohibitedItems = false;
let beforeDeadline = true;

let baggageLimitInKg = 0;
let extraCharge = 0;

if (ticketValid == false) {
    console.log("Check-in Rejected: Invalid ticket");
} 
else if (passportVerified == false) {
    console.log("Check-in Rejected: Passport verification incomplete");
} 
else if (prohibitedItems) {
    console.log("Check-in Rejected: Prohibited items found");
} 
else if (beforeDeadline == false) {
    console.log("Check-in Rejected: Check-in deadline passed");
} 
else {

    switch (flightType) {
        case "Domestic":
            baggageLimitInKg = 20;
            break;

        case "International":
            baggageLimitInKg = 30;
            break;

        default:
            console.log("Invalid flight type");
    }

    if (flightType == "Domestic" || flightType == "International") {

        if (baggageWeight > baggageLimitInKg) {
            extraCharge = (baggageWeight - baggageLimitInKg) * 1000;
        }

        console.log("Baggage Check-in Successful");
        console.log("Extra Charge: Rs.", extraCharge);
    }
}