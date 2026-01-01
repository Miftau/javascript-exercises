// 16. Character check
let character = "A";
if (character >= "A" && character <= "Z") {
  console.log("Uppercase letter");
} else if (character >= "a" && character <= "z") {
  console.log("Lowercase letter");
} else {
  console.log("Neither uppercase nor lowercase");
}

// 17. Driving eligibility
let driverAge = 25;
let hasLicense = true;
console.log(driverAge >= 18 && hasLicense ? "Can drive" : "Cannot drive");

// 18. Membership discount
let totalAmount = 1000;
let isMember = true;
let discountRate = isMember ? 0.20 : 0.05;
let finalAmount = totalAmount - (totalAmount * discountRate);
console.log("Final amount:", finalAmount);

// 19. Numbers divisible by 3
let limit = 15;
for (let i = 1; i <= limit; i++) {
  if (i % 3 === 0) {
    console.log(i);
  }
}

// 20. Greeting based on time
let hour = 14;
if (hour >= 5 && hour <= 11) {
  console.log("Good morning");
} else if (hour >= 12 && hour <= 17) {
  console.log("Good afternoon");
} else if (hour >= 18 && hour <= 21) {
  console.log("Good evening");
} else {
  console.log("Good night");
}