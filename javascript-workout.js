//challenege 1
const name = "Sarah";
const age = 34;
const programmedBefore = false;

console.log("My name is " + name);
console.log("My age is " + age);
console.log("I have programmed before: " + programmedBefore);

//challenge 2
console.log(`${name} is ${age} years old and is new to programming.`);

//challenge 3
let score = 72;
if (score >= 50) {
  console.log("Pass");
} else {
  console.log("Fail");
}

score = 38;
if (score >= 50) {
  console.log("Pass");
} else {
  console.log("Fail");
}

//challenge 4
for (let i = 1; i <= 10; i++) {
  console.log(i);
}


//challenge 5
const fruits = ["apple", "banana", "orange", "kiwi"];
fruits.push("grape");
console.log(fruits);

const fruitsWithA = fruits.filter(fruit => fruit.includes("a"));
console.log(fruitsWithA);

const fruitLengths = fruits.map(fruit => fruit.length);
console.log(fruitLengths);

//challenge 6
function greet(name) {
  return `Hello, ${name}! Welcome to programming.`;
}
console.log(greet("Alex"));
console.log(greet("Sarah"));
console.log(greet("Marcus"));

//challenge 7
const programmer = {
  name: "John",
  yearsInCareer: 5,
  favoriteLanguage: "JavaScript",
  stillLearning: true
};
console.log(programmer);
console.log(programmer.yearsInCareer);

//challenge 8
const concepts = [
  { name: "Variables", difficulty: "Easy" },
  { name: "Functions", difficulty: "Medium" },
  { name: "Loops", difficulty: "Easy" }
];
const easyConcepts = concepts.filter(concept => concept.difficulty === "Easy");
console.log(easyConcepts);

//challenge 9
const students = [
  { name: "Sarah", moduleNumber: 7, completed: true },
  { name: "Marcus", moduleNumber: 5, completed: true },
  { name: "Priya", moduleNumber: 4, completed: false },
  { name: "Yuki", moduleNumber: 8, completed: true },
  { name: "Liam", moduleNumber: 2, completed: false }

];
const completedStudents = students.filter(student => student.completed);
const completedNames = completedStudents.map(student => student.name);
console.log("Completed students:", completedNames);

//challenge 10
const products = [
    { name: "Laptop", price: 999.99, inStock: true },
    { name: "Mouse", price: 29.99, inStock: true },
    { name: "Keyboard", price: 79.99, inStock: false },
    { name: "Monitor", price: 249.99, inStock: true },
    { name: "USB Cable", price: 9.99, inStock: true }
];

const inStockProducts = products.filter(product => product.inStock);

const prices = inStockProducts.map(product => product.price);

let total = 0;

for (let i = 0; i < prices.length; i++) {
    total += prices[i];
}

console.log(`Total value of in-stock items: $${total.toFixed(2)}`);
