// 11. Grade assignment
let marks = 85;
let grade;
if (marks >= 90) grade = "A";
else if (marks >= 80) grade = "B";
else if (marks >= 70) grade = "C";
else if (marks >= 60) grade = "D";
else grade = "F";
console.log("Grade:", grade);

// 12. Rectangle area and perimeter
let length = 5;
let width = 10;
console.log("Area:", length * width);
console.log("Perimeter:", 2 * (length + width));

// 13. Leap year check
let year = 2024;
if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
  console.log("Leap year");
} else {
  console.log("Not a leap year");
}

// 14. Divisibility check
let numCheck = 47;
if (numCheck % 3 === 0 && numCheck % 5 === 0) {
  console.log("Divisible by both 3 and 5");
} else if (numCheck % 3 === 0) {
  console.log("Divisible by 3 only");
} else if (numCheck % 5 === 0) {
  console.log("Divisible by 5 only");
} else {
  console.log("Not divisible by 3 or 5");
}

// 15. Average and performance
let subject1 = 78;
let subject2 = 85;
let subject3 = 92;
let average = (subject1 + subject2 + subject3) / 3;

if (average >= 90) console.log("Excellent");
else if (average >= 75) console.log("Good");
else if (average >= 60) console.log("Average");
else console.log("Needs improvement");


