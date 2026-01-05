// ===============================
// DAY 2 – JavaScript Core Concepts
// ===============================

// --------------------------------
// What are Objects in JavaScript?
// --------------------------------
// Objects are collections of key-value pairs.
// They are used to represent real-world entities.
// Objects can store properties (data) and methods (functions).
// Objects are non-primitive data types and are stored by reference.

const user = {
  name: "Rahul",
  age: 22,
  isAdmin: false
};

// --------------------------------
// What are Functions?
// --------------------------------
// A function is a reusable block of code used to perform a task.
// Functions improve code reusability and readability.
// In JavaScript, functions are first-class citizens.

function add(a, b) {
  return a + b;
}

// --------------------------------
// Call Stack and Event Loop
// --------------------------------
// Call Stack keeps track of function execution.
// JavaScript is single-threaded, so it executes one function at a time.
// Event Loop manages asynchronous operations.
// It checks the call stack, microtask queue, and macrotask queue.

function first() {
  console.log("First");
}

function second() {
  console.log("Second");
}

first();
second();

// --------------------------------
// What is DOM?
// --------------------------------
// DOM stands for Document Object Model.
// It represents the HTML page as a tree structure.
// JavaScript uses DOM to manipulate HTML and CSS.

document.body.style.backgroundColor = "lightblue";

// --------------------------------
// undefined vs not defined vs NaN
// --------------------------------
// undefined: variable declared but not assigned a value.
// not defined: variable never declared (ReferenceError).
// NaN: result of invalid mathematical operation.

let x;
console.log(x); // undefined

// console.log(y); // not defined (ReferenceError)

console.log("abc" * 2); // NaN

// --------------------------------
// Arrow Functions
// --------------------------------
// Arrow functions are shorter syntax for functions.
// They do not have their own 'this' keyword.
// Mostly used in callbacks and array methods.

const multiply = (a, b) => a * b;

// --------------------------------
// for-in Loop
// --------------------------------
// for-in loop is used to iterate over object keys.
// It is not recommended for arrays.

const person = {
  name: "Amit",
  age: 25,
  city: "Delhi"
};

for (let key in person) {
  console.log(key, person[key]);
}

// --------------------------------
// Scope in JavaScript
// --------------------------------
// Local Scope: variables inside a function.
// Block Scope: variables inside {} using let/const.
// Function Scope: variables declared with var.
// Scope Chain: JavaScript searches variables from local to global.

let globalVar = "I am global";

function scopeTest() {
  let localVar = "I am local";
  console.log(globalVar);
}

scopeTest();

// --------------------------------
// null vs undefined (where to use)
// --------------------------------
// undefined means value not assigned.
// null means value intentionally set to empty.

let a;
let b = null;

// --------------------------------
// map and filter in Arrays
// --------------------------------
// map creates a new array by transforming elements.
// filter creates a new array based on a condition.

const numbers = [1, 2, 3, 4, 5];

const doubled = numbers.map(num => num * 2);
const evens = numbers.filter(num => num % 2 === 0);

// --------------------------------
// Count number of 0s in array
// --------------------------------

const binaryArray = [0, 1, 0, 1, 0, 0, 1];
let zeroCount = 0;

for (let num of binaryArray) {
  if (num === 0) {
    zeroCount++;
  }
}

console.log(zeroCount);

// --------------------------------
// Count odd and even numbers
// --------------------------------

const arr = [1, 2, 3, 4, 5, 6];
let evenCount = 0;
let oddCount = 0;

for (let num of arr) {
  if (num % 2 === 0) {
    evenCount++;
  } else {
    oddCount++;
  }
}

console.log(evenCount, oddCount);

// --------------------------------
// Count vowels in a string
// --------------------------------

const str = "javascript";
const vowels = "aeiou";
let vowelCount = 0;

for (let char of str.toLowerCase()) {
  if (vowels.includes(char)) {
    vowelCount++;
  }
}

console.log(vowelCount);
