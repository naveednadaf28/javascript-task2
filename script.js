// =========================
// Section 1: Printing & User Interaction
// =========================

// 1. Print your name and designation in the console
console.log("Name: Naveed");
console.log("Designation: Frontend Developer Trainee");

// 2. Show an alert
alert("Welcome to JavaScript Session");

// 3. Ask the user using confirm() and print result
let likesCoding = confirm("Do you like coding?");
console.log("Do you like coding?:", likesCoding);

// 4. Take user input for favorite food using prompt() and print it
let favoriteFood = prompt("Enter your favorite food:");
console.log("Favorite Food:", favoriteFood);

// 5. Display on UI using document.writeln()
document.writeln("Good Evening Team");
document.writeln("<br><br>");


// =========================
// Section 2: Console Methods
// =========================

// 1. Print a number using console.log()
console.log(100);

// 2. Print a warning message
console.warn("This is a warning");

// 3. Print an error message
console.error("Something went wrong!");

// 4. Clear the console after printing 3 messages
console.clear();


// =========================
// Section 3: Data Types
// =========================

// 1. Create a variable with your name and print its type
let myName = "Naveed";
console.log("myName:", myName);
console.log("Type of myName:", typeof myName);

// 2. Store your age and print the datatype
let age = 27;
console.log("age:", age);
console.log("Type of age:", typeof age);

// 3. Store a boolean value and print it
let isLearningJS = true;
console.log("isLearningJS:", isLearningJS);
console.log("Type of isLearningJS:", typeof isLearningJS);

// 4. Declare a variable without value and print it
let noValue;
console.log("noValue:", noValue);
console.log("Type of noValue:", typeof noValue);

// 5. Assign null to a variable and print it
let emptyValue = null;
console.log("emptyValue:", emptyValue);
console.log("Type of emptyValue:", typeof emptyValue);

document.writeln("Section 3 completed");
document.writeln("<br><br>");


// =========================
// Section 4: Arrays
// =========================

// 1. Create an array of 5 fruits and print it
let fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];
console.log("Fruits Array:", fruits);

// 2. Print first and last element
console.log("First Fruit:", fruits[0]);
console.log("Last Fruit:", fruits[fruits.length - 1]);

// 3. Add one more fruit dynamically and print updated array
fruits.push("Pineapple");
console.log("After push:", fruits);

// 4. Remove the last element and print array
fruits.pop();
console.log("After pop:", fruits);

// 5. Find the length of the array
console.log("Length of fruits array:", fruits.length);

document.writeln("Section 4 completed");
document.writeln("<br><br>");


// =========================
// Section 5: Objects
// =========================

// 1. Create an object for a student
let student = {
  name: "Naveed",
  age: 27,
  course: "JavaScript",
  fruitsList: ["Apple", "Banana", "Mango"]
};

// 2. Print the student name
console.log("Student Name:", student.name);

// 3. Add a new property dynamically
student.college = "KLEIT";
console.log("Student object after adding college:", student);

// 4. Access nested array inside object
console.log("Nested array fruitsList:", student.fruitsList);
console.log("First fruit from nested array:", student.fruitsList[0]);

// 5. Update a property value
student.course = "Frontend Development";
console.log("Updated student object:", student);

document.writeln("Section 5 completed");
document.writeln("<br><br>");


// =========================
// Section 6: Operators
// =========================

let num1 = 20;
let num2 = 5;

console.log("Addition:", num1 + num2);
console.log("Subtraction:", num1 - num2);
console.log("Multiplication:", num1 * num2);
console.log("Division:", num1 / num2);
console.log("Remainder:", num1 % num2);
console.log("Exponent:", num1 ** 2);

document.writeln("Section 6 completed");
document.writeln("<br><br>");


// =========================
// Section 7: Increment & Decrement
// =========================

// 1. Post increment
let x = 10;
console.log("Post increment x++:", x++);
console.log("Value after post increment:", x);

// 2. Pre increment
let y = 10;
console.log("Pre increment ++y:", ++y);
console.log("Value after pre increment:", y);

// 3. Difference between num++ and ++num
let p = 5;
console.log("p++:", p++); // first use, then increase
console.log("After p++:", p);

let q = 5;
console.log("++q:", ++q); // first increase, then use
console.log("After ++q:", q);

// 4. Decrement operator
let d = 8;
console.log("d--:", d--);
console.log("After d--:", d);
console.log("--d:", --d);
console.log("After --d:", d);

// 5. Predict output before running
let a = 5;
let b = a++;
let c = ++a;

console.log("a:", a);
console.log("b:", b);
console.log("c:", c);

document.writeln("Section 7 completed");
document.writeln("<br><br>");


// =========================
// Section 8: Real-Time Logic Tasks
// =========================

// 1. Ask user age and check if eligible to vote
let userAge = Number(prompt("Enter your age:"));
if (userAge >= 18) {
  console.log("Eligible to vote");
} else {
  console.log("Not eligible to vote");
}

// 2. Ask user name and greet
let userName = prompt("Enter your name:");
console.log("Hello " + userName);

// 3. Store marks in array and print highest value
let marks = [65, 89, 95, 76, 88];
console.log("Marks Array:", marks);
console.log("Highest Marks:", Math.max(...marks));

// 4. Create object for fruits category and access values
let fruitsCategory = {
  categoryName: "Tropical Fruits",
  items: ["Mango", "Pineapple", "Papaya"],
  color: "Mixed"
};

console.log("Fruits Category Object:", fruitsCategory);
console.log("Category Name:", fruitsCategory.categoryName);
console.log("Items:", fruitsCategory.items);
console.log("First Item:", fruitsCategory.items[0]);

// 5. Combine prompt + array
let favFruit1 = prompt("Enter your 1st favorite fruit:");
let favFruit2 = prompt("Enter your 2nd favorite fruit:");
let favFruit3 = prompt("Enter your 3rd favorite fruit:");

let favoriteFruits = [favFruit1, favFruit2, favFruit3];
console.log("User Favorite Fruits:", favoriteFruits);

document.writeln("Section 8 completed");
document.writeln("<br><br>");
document.writeln("JavaScript Task Completed Successfully");