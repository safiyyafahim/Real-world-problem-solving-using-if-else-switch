// 3. Car Parking Management

console.log("3. Car Parking Management");

let hours = 5;
let ticketLost = false;
let parkingFull = false;
let fee = 0;

if (parkingFull) {
    console.log("Parking is full. Entry not allowed.");
} 
else {
    if (hours <= 1) {
        fee = 100;
    } 
    else if (hours <= 3) {
        fee = 100 + ((hours - 1) * 50);
    } 
    else {
        fee = 100 + (2 * 50) + ((hours - 3) * 30);
    }

    if (ticketLost) {
        fee = fee + 1000;
    }

    console.log("Parking Fee: Rs.", fee);
}
