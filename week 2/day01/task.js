console.log("Task 1: Array and object destructuring");
const car = { brand: "Tesla", model: "Model 3", color: "white" };
const { brand, model } = car;
console.log("Car brand:", brand);
console.log("Car model:", model);

const carParts = ["engine", "wheels", "doors"];
const [firstPart, secondPart, thirdPart] = carParts;
console.log("Car parts:", firstPart, secondPart, thirdPart);
console.log("Task 2: Spread and rest");
const fruits = ["apple", "banana"];
const moreFruits = ["cherry", "mango"];
const allFruits = [...fruits, ...moreFruits];
console.log("All fruits:", allFruits);

const printFruits = (...fruitList) => {
	console.log("Fruits:", fruitList.join(", "));
};
printFruits(...allFruits);
console.log("Task 3: Template literals");
const name = "Priya";
const course = "JavaScript Mastery";
console.log(`Hello ${name}! Welcome to ${course}.`);
console.log("Task 4: ES6 greeting");
const user = { name: "Aman", age: 22 };
const greet = (user) => {
	return `Hello ${user.name}, you are ${user.age} years old.`;
};
console.log(greet(user));

console.log("Mini Challenge: ES6 code transformer");
const numbers = [1, 2, 3];
const doubled = numbers.map((number) => number * 2);
console.log("Doubled numbers:", doubled);

console.log("ES6 is important because it helps developers write cleaner, easier-to-read JavaScript.");

