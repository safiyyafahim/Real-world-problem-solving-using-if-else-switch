// 11. Job Recruitment System

console.log("11. Job Recruitment System");

let age = 25;
let degreeCompleted = true;
let experience = 3;
let technicalScore = 80;
let communicationScore = 70;
let interviewCompleted = true;
let hrApproval = true;

if (age < 21 || age > 35) {
    console.log("Rejected: Age requirement not satisfied");
} 
else if (degreeCompleted == false) {
    console.log("Rejected: Degree not completed");
} 
else if (experience < 2) {
    console.log("Rejected: Minimum 2 years of experience required");
} 
else if (technicalScore < 70) {
    console.log("Rejected: Technical test score is too low");
} 
else if (communicationScore < 60) {
    console.log("Rejected: Communication score is too low");
} 
else if (interviewCompleted == false) {
    console.log("Rejected: Interview not completed");
} 
else if (hrApproval == false) {
    console.log("Rejected: HR approval not received");
} 
else {
    console.log("Congratulations! Candidate Selected");
}
