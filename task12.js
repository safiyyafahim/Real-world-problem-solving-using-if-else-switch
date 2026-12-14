// 12. Event Ticket Management

console.log("12. Event Ticket Management");

let category = "VIP";
let availableTickets = 10;
let ticketCount = 4;
let customerAge = 10;

let ticketPrice = 0;
let totalAmount = 0;

switch (category) {
    case "Silver":
        ticketPrice = 2000;
        break;

    case "Gold":
        ticketPrice = 5000;
        break;

    case "Platinum":
        ticketPrice = 10000;
        break;

    case "VIP":
        ticketPrice = 15000;
        break;

    default:
        console.log("Invalid ticket category");
}

if (category == "Silver" || category == "Gold" || category == "Platinum" || category == "VIP") {

    if (ticketCount > 5) {
        console.log("Maximum 5 tickets can be purchased");
    } 
    else if (ticketCount > availableTickets) {
        console.log("Tickets are not available");
    } 
    else if (category == "VIP" && customerAge < 18) {
        console.log("VIP tickets are only available for customers aged 18 or above");
    } 
    else {
        totalAmount = ticketPrice * ticketCount;

        if (ticketCount >= 3) {
            totalAmount = totalAmount - (totalAmount * 0.05);
        }

        console.log("Ticket Purchase Successful");
        console.log("Total Amount: Rs.", totalAmount);
    }
}