let score = Number(prompt("Enter student score:"));
let grade;

if (score >= 80 && score <= 100) {
  grade = 'A';
} else if (score >= 70 && score <= 79) {
  grade = 'B';
} else if (score >= 60 && score <= 69) {
  grade = 'C';
} else if (score >= 50 && score <= 59) {
  grade = 'D';
} else if (score >= 0 && score <= 49) {
  grade = 'F';
} else {
  grade = 'Invalid score';
}

console.log("grade =", grade);

let dayInput = prompt("what is the day today: ")
let day = dayInput ? dayInput.toLowerCase() : "";
// 2. Check whether it is a weekend or a working day
if (day === "saturday" || day === "sunday") {
  console.log(`${dayInput} is a weekend.`);
} else if (["monday", "tuesday", "wednesday", "thursday", "friday"].includes(day)) {
  console.log(`${dayInput} is a working day.`);
} else {
  console.log("Invalid day entered.");
}

let monthInput = prompt("Enter a month:");
let yearInput = Number(prompt("Enter a year:"));

// Normalize month input to lowercase
let month = monthInput ? monthInput.toLowerCase() : "";

// Check if the year is a leap year
const isLeapYear = (yearInput % 4 === 0 && yearInput % 100 !== 0) || (yearInput % 400 === 0);

if (["january", "march", "may", "july", "august", "october", "december"].includes(month)) {
  console.log(`${monthInput} has 31 days.`);
} else if (["april", "june", "september", "november"].includes(month)) {
  console.log(`${monthInput} has 30 days.`);
} else if (month === "february") {
  if (isLeapYear) {
    console.log(`${monthInput} has 29 days in ${yearInput}.`);
  } else {
    console.log(`${monthInput} has 28 days in ${yearInput}.`);
  }
} else {
  console.log("Invalid month entered.");
}