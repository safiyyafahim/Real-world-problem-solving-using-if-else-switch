// 5. Restaurant Table Reservation

console.log("5. Restaurant Table Reservation");

let people = 3;
let tableAvailable = true;
let timeValid = true;
let tableType = "";


if (people <= 2) {
    tableType = "Small Table";
}
else if (people <= 5) {
    tableType = "Medium Table";
}
else if (people <= 10) {
    tableType = "Large Table";
}
else {
    tableType = "Group Reservation";
}

if (people >= 1) {
    if (timeValid) {
        if (tableAvailable) {
            console.log("Reservation Successful");
            console.log("Table Type:", tableType);
        }
        else {
            console.log("Selected table is not available");
        }
    }
    else {
        console.log("Invalid reservation time");
    }
}
else{
    console.log("Invalid Input");
    
}
