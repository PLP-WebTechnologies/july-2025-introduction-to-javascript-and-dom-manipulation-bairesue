// Part 1: JavaScript Basics — Variables, Conditionals
document.getElementById("checkAgeBtn").addEventListener("click", () => {
  const age = parseInt(document.getElementById("ageInput").value);
  const result = document.getElementById("result");

  if (age >= 18) {
    result.textContent = "✅ You're an adult.";
  } else if (age > 0) {
    result.textContent = "🚫 You're a minor.";
  } else {
    result.textContent = "⚠️ Please enter a valid age.";
  }
});

//  Part 2: Functions — Reusability

// Function to calculate total price
function calculateTotal(price, quantity) {
  return price * quantity;
}

// Function to toggle visibility of an element
function toggleVisibility(id) {
  const element = document.getElementById(id);
  element.classList.toggle("hidden");
}

document.getElementById("toggleBtn").addEventListener("click", () => {
  toggleVisibility("toggleMessage");
});

// Part 3: Loops — Repetition

// Using forEach to list skills
const skills = ["HTML", "CSS", "JavaScript", "Git", "Responsive Design"];
const skillsList = document.getElementById("skillsList");

skills.forEach(skill => {
  const li = document.createElement("li");
  li.textContent = skill;
  skillsList.appendChild(li);
});

// Using for loop to create a countdown
const countdownList = document.getElementById("countdownList");

for (let i = 5; i >= 0; i--) {
  const li = document.createElement("li");
  li.textContent = `Countdown: ${i}`;
  countdownList.appendChild(li);
}
