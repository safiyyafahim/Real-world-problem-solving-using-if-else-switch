// 10. Warehouse Product Dispatch

console.log("10. Warehouse Product Dispatch");

let productInStock = true;
let qualityPassed = true;
let packagingCompleted = true;
let addressVerified = true;
let fragileProduct = true;
let specialPackaging = false;

if (productInStock) {

    if (qualityPassed) {

        if (packagingCompleted) {

            if (addressVerified) {

                if (fragileProduct == true && specialPackaging == false) {
                    console.log("Dispatch Failed: Special packaging required");
                } 
                else {
                    console.log("Product Dispatch Confirmed");
                }

            } 
            else {
                console.log("Dispatch Failed: Address not verified");
            }

        } 
        else {
            console.log("Dispatch Failed: Packaging not completed");
        }

    } 
    else {
        console.log("Dispatch Failed: Quality inspection failed");
    }

} 
else {
    console.log("Dispatch Failed: Product out of stock");
}
