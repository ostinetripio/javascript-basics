// 🚀 JavaScript Fundamentals Assignment
// =====================================

// 🎯 Part 1: Basics — Variables, Conditionals
const checkAgeBtn = document.getElementById("checkAgeBtn");
const ageResult = document.getElementById("ageResult");

checkAgeBtn.addEventListener("click", () => {
  const ageInput = document.getElementById("ageInput").value;
  const age = parseInt(ageInput);

  if (isNaN(age)) {
    ageResult.textContent = "Please enter a valid number.";
  } else if (age < 18) {
    ageResult.textContent = "You are a minor.";
  } else {
    ageResult.textContent = "You are an adult.";
  }
});

// ❤️ Part 2: Functions — Reusability
// Function to calculate total of an array
function calculateTotal(prices) {
  let sum = 0;
  for (let price of prices) {
    sum += price;
  }
  return sum;
}

// Function to format a string
function formatString(str) {
  return str.trim().toUpperCase();
}

document.getElementById("calcTotalBtn").addEventListener("click", () => {
  const prices = [10, 25, 30, 15];
  const total = calculateTotal(prices);
  document.getElementById("totalResult").textContent =
    "Total price = $" + total;
});

document.getElementById("formatStringBtn").addEventListener("click", () => {
  const raw = "   hello javascript!   ";
  const formatted = formatString(raw);
  document.getElementById("formatResult").textContent =
    "Formatted string: " + formatted;
});

// 🔁 Part 3: Loops — Repetition
document.getElementById("countdownBtn").addEventListener("click", () => {
  const countdownList = document.getElementById("countdownList");
  countdownList.innerHTML = ""; // clear previous
  for (let i = 5; i >= 1; i--) {
    const li = document.createElement("li");
    li.textContent = i;
    countdownList.appendChild(li);
  }
});

document.getElementById("listNamesBtn").addEventListener("click", () => {
  const names = ["Alice", "Bob", "Charlie", "Diana"];
  const namesList = document.getElementById("namesList");
  namesList.innerHTML = "";
  names.forEach((name) => {
    const li = document.createElement("li");
    li.textContent = name;
    namesList.appendChild(li);
  });
});

// 🌐 Part 4: DOM Manipulation
const dynamicHeading = document.getElementById("dynamicHeading");
const toggleColorBtn = document.getElementById("toggleColorBtn");
const changeTextBtn = document.getElementById("changeTextBtn");
const addItemBtn = document.getElementById("addItemBtn");
const dynamicList = document.getElementById("dynamicList");

// Change text of heading
changeTextBtn.addEventListener("click", () => {
  dynamicHeading.textContent = "The heading has been changed!";
});

// Toggle background color
toggleColorBtn.addEventListener("click", () => {
  if (document.body.style.backgroundColor === "lightblue") {
    document.body.style.backgroundColor = "#f4f4f4";
  } else {
    document.body.style.backgroundColor = "lightblue";
  }
});

// Add new item to list
addItemBtn.addEventListener("click", () => {
  const newItem = document.createElement("li");
  newItem.textContent = "New Dynamic Item";
  dynamicList.appendChild(newItem);
});
