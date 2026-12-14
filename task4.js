// 4. Courier Delivery Management

console.log("4. Courier Delivery Management");

let weightInKg = 4;
let international = true;
let restrictedItem = true;
let charge = 0;

if (restrictedItem) {
    console.log("Delivery Rejected: Restricted item");
} 
else {
    if (weightInKg <= 1) {
        charge = 200;
    } 
    else if (weightInKg <= 5) {
        charge = 500;
    } 
    else if (weightInKg <= 10) {
        charge = 1000;
    } 
    else {
        charge = 1500;
    }

    if (international == true) {
        charge = charge + 2000;
    }

    console.log("Final Courier Charge: Rs.", charge);
}
