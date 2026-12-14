// 9. Gym Membership Management

console.log("9. Gym Membership Management");

let plan = "Quarterly";
let personalTrainer = true;
let locker = true;
let paymentSuccessful = true;
let activeMembership = true;

let amount = 0;
let membershipStatus = "";

switch (plan) {
    case "Monthly":
        amount = 3000;
        break;

    case "Quarterly":
        amount = 8000;
        break;

    case "Annual":
        amount = 25000;
        break;

    default:
        console.log("Invalid membership plan");
}

if (plan == "Monthly" || plan == "Quarterly" || plan == "Annual") {

    if (paymentSuccessful) {

        if (personalTrainer) {
            amount = amount + 5000;
        }

        if (locker) {
            amount = amount + 1000;
        }

        if (activeMembership) {
            membershipStatus = "Membership Renewal";
        } 
        else {
            membershipStatus = "New Membership";
        }

        console.log(membershipStatus);
        console.log("Payment Successful");
        console.log("Final Membership Amount: Rs.", amount);
    } 
    else {
        console.log("Payment Failed");
    }
}
