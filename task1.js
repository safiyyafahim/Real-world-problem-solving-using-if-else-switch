// 1. Railway Ticket Reservation

console.log("1. Railway Ticket Reservation");

let age = 10;
let ticketPrice = 2000;
let availableSeats = 5;
let travelDateValid = true;

let finalPrice = 0;

if (travelDateValid == true) {
    if (availableSeats > 0) {
        if (age < 5) {
            finalPrice = 0;
        } 
        else if (age <= 12) {
            finalPrice = ticketPrice / 2;
        } 
        else {
            finalPrice = ticketPrice;
        }

        console.log("Booking Successful");
        console.log("Ticket Price: Rs.", finalPrice);
    } 
    else {
        console.log("Booking Failed: No seats available");
    }
} 
else {
    console.log("Booking Failed: Invalid travel date");
}