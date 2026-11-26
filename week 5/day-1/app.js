// Importing custom module & core path module
const path = require("path");
const { add, subtract } = require("./math");

console.log("Current File:", path.basename(__filename));
console.log("Directory:", path.dirname(__filename));
console.log("Extension:", path.extname(__filename));

console.log("5 + 10 =", add(5, 10));
console.log("10 - 4 =", subtract(10, 4));
