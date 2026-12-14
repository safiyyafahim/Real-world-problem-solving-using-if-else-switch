// 18. Digital Wallet Security System

console.log("18. Digital Wallet Security System");

let walletActive = true;
let pinCorrect = true;
let incorrectAttempts = 1;
let transactionAmount = 60000;
let otpCorrect = true;
let walletBalance = 100000;
let todayTransactionTotal = 50000;
let dailyLimit = 100000;

if (walletActive == false) {
    console.log("Transaction Failed: Wallet is inactive");
}
else if (incorrectAttempts >= 3) {
    console.log("Wallet temporarily blocked");
}
else if (pinCorrect == false) {
    incorrectAttempts++;

    console.log("Incorrect PIN. Attempts: ", incorrectAttempts);

}
else if (transactionAmount <= 0) {
    console.log("Transaction Failed: Invalid amount");
}
else if (transactionAmount > walletBalance) {
    console.log("Transaction Failed: Insufficient balance");
}
else if (todayTransactionTotal + transactionAmount > dailyLimit) {
    console.log("Transaction Failed: Daily transaction limit exceeded");
}
else if (transactionAmount > 50000 && otpCorrect == false) {
    console.log("Transaction Failed: Incorrect OTP");
}
else {
    walletBalance = walletBalance - transactionAmount;

    console.log("Transaction Successful");
    console.log("Remaining Balance: Rs.", walletBalance);
}