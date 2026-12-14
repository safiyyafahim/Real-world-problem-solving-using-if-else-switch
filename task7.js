// 7. Library Book Borrowing System

console.log("7. Library Book Borrowing System");

let membershipActive = true;
let membershipType = "Premium";
let borrowedBooks = 3;
let overdueBooks = true;
let bookAvailable = true;

let bookLimit = 0;

switch (membershipType) {
    case "Basic":
        bookLimit = 2;
        break;

    case "Premium":
        bookLimit = 5;
        break;

    case "Gold":
        bookLimit = 10;
        break;

    default:
        console.log("Invalid membership type");
}

if (membershipType == "Basic" || membershipType == "Premium" || membershipType == "Gold") {

    if (membershipActive) {
        if (overdueBooks) {
            console.log("Book cannot be issued: Overdue books exist");
        } 
        else if (borrowedBooks >= bookLimit) {
            console.log("Book cannot be issued: Borrowing limit reached");
        } 
        else if (bookAvailable) {
            console.log("Book Issued Successfully");
        } 
        else {
            console.log("Book is not available");
        }
    } 
    else {
        console.log("Membership is not active");
    }
}
