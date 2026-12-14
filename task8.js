// 8. Vehicle Insurance Renewal

console.log("8. Vehicle Insurance Renewal");

let vehicleAge = 4;
let previousAccident = true;
let noClaimBonus = true;
let documentsValid = true;

let premium = 0;

if (documentsValid == false) {
    console.log("Insurance Renewal Rejected: Documents expired");
} 
else {
    if (vehicleAge < 5) {
        premium = 10000;
    } 
    else if (vehicleAge <= 10) {
        premium = 15000;
    } 
    else {
        premium = 20000;
    }

    if (previousAccident) {
        premium = premium + (premium * 0.15);
    }

    if (noClaimBonus) {
        premium = premium - (premium * 0.10);
    }

    console.log("Insurance Renewal Successful");
    console.log("Final Insurance Premium: Rs.", premium);
}
