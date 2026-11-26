// Task 3 (Step 1): Math Utility Module
function add(a, b) {
  return a + b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) return "Cannot divide by zero";
  return a / b;
}

module.exports = { add, multiply, divide };
