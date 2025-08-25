/***********************************************
 * Part 1: Variable Declarations and Conditionals
 ***********************************************/
let artistName = "Lulu B";
let isMusician = true;
let age = 21;

if (isMusician) {
  console.log(`${artistName} is a musician and also a coder.`);
} else {
  console.log(`${artistName} is not a musician.`);
}

/***********************************************
 * Part 2: Custom Functions
 ***********************************************/
function greetUser() {
  document.getElementById("message").textContent =
    `Hello, welcome to ${artistName}'s portfolio! 🎶`;
}

function calculateYearsTo30(currentAge) {
  return 30 - currentAge;
}

/***********************************************
 * Part 3: Loop Examples
 ***********************************************/
// For loop
for (let i = 1; i <= 3; i++) {
  console.log(`Loop iteration ${i}`);
}

// While loop
let count = 0;
while (count < 3) {
  console.log(`While loop count: ${count}`);
  count++;
}

/***********************************************
 * Part 4: DOM Interactions
 ***********************************************/
document.getElementById("greetBtn").addEventListener("click", () => {
  greetUser();
  let yearsLeft = calculateYearsTo30(age);
  document.getElementById("message").textContent += 
    ` You have ${yearsLeft} years until you turn 30 🎂.`;
});

document.getElementById("themeBtn").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

document.getElementById("main-title").style.color = "purple"; // Change heading color