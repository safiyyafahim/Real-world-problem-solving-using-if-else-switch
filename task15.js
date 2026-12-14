// 15. School Transport Management

console.log("15. School Transport Management");

let admissionActive = true;
let locationWithinArea = true;
let routeAvailable = true;
let busSeatAvailable = true;
let feePaid = true;
let pickupPointAssigned = true;

if (admissionActive) {

    if (locationWithinArea) {

        if (routeAvailable) {

            if (busSeatAvailable) {

                if (feePaid) {

                    if (pickupPointAssigned) {
                        console.log("Transport Registration Confirmed");
                    } 
                    else {
                        console.log("Registration Failed: Pickup point not assigned");
                    }

                } 
                else {
                    console.log("Registration Failed: Transport fee not paid");
                }

            } 
            else {
                console.log("Registration Failed: No available bus seats");
            }

        } 
        else {
            console.log("Registration Failed: Selected route unavailable");
        }

    } 
    else {
        console.log("Registration Failed: Location outside service area");
    }

} 
else {
    console.log("Registration Failed: School admission is not active");
}