// 13. Traffic Signal Control System

console.log("13. Traffic Signal Control System");

let signalColour = "Green";
let emergencyVehicle = false;
let pedestrianCrossing = true;
let policeOverride = true;
let policeInstruction = "Stop";

if (policeOverride) {
    console.log("Traffic Police Instruction:", policeInstruction);
} 
else if (emergencyVehicle) {
    console.log("Action: Give priority to emergency vehicle");
} 
else if (pedestrianCrossing) {
    console.log("Action: Stop vehicles for pedestrians");
} 
else {
    switch (signalColour) {
        case "Red":
            console.log("Action: Stop");
            break;

        case "Yellow":
            console.log("Action: Prepare to stop");
            break;

        case "Green":
            console.log("Action: Move");
            break;

        default:
            console.log("Invalid signal colour");
    }
}