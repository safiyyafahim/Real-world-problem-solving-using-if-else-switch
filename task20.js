// 20. Online Freelancing Project Assignment

console.log("20. Online Freelancing Project Assignment");

let accountVerified = true;
let skillsMatch = true;
let freelancerRating = 4.5;
let activeProjects = 2;
let projectBudget = 50000;
let minimumBudget = 30000;
let paymentInEscrow = true;

if (accountVerified == false) {
    console.log("Project Rejected: Account is not verified");
} 
else if (skillsMatch == false) {
    console.log("Project Rejected: Skills do not match requirements");
}
else if (freelancerRating < 4.0) {
    console.log("Project Rejected: Rating is below 4.0");
} 
else if (activeProjects >= 3) {
    console.log("Project Rejected: Maximum active projects reached");
} 
else if (projectBudget < minimumBudget) {
    console.log("Project Rejected: Budget is below minimum requirement");
} 
else if (paymentInEscrow == false) {
    console.log("Project Rejected: Client payment not deposited into escrow");
} 
else {
    console.log("Project Assignment Approved");
    console.log("Project Budget: Rs.", projectBudget);
}