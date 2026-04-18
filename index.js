// Declare three variables using const and let: your name (string), your age (number), and a boolean called isStudent. Log all three to the console on separate lines.
const name = "Alice";
let age = 25;
const isStudent = true;

console.log(name);
console.log(age);
console.log(isStudent);

//Write an arrow function called multiply that takes two numbers and returns their product. Then call it with 6 and 7 and log the result to the console.
const multiply = (a, b) => a * b;
const result = multiply(6, 7);
console.log(result);

// Write a function that greetUser
function greetUser(name) {
    return `Hello, Welcome to TechCrush ${name}!`;
}
console.log(greetUser("Ephraim"));

//create an array of fruits and add pineapple to it.
const fruits = ["mango", "orange", "banana"];
fruits.push("pineapple");
console.log(fruits);

// remove first fruit
const firstFruit = fruits.shift();
console.log(fruits);

//log the updated array and the length
console.log(fruits.length);

// using map to doubled each number in the array
const numbers = [3, 6, 9, 12, 15];
const doubledNumbers = numbers.map(num => num * 2);
console.log(doubledNumbers);

// create an object call myProfile
const myProfile = {
    name: "Ephraim",
    age: 21,
    country: "Canada",
    hobby: "swimming"
};
// log the name,hobby and age.
console.log(myProfile.name);
console.log(myProfile.hobby);
console.log(myProfile.age);

// write  a function that trims extra space from both inputs and returns the full name in the format "Last Name, First Name".
function formatName(firstName, lastName) {
    const trimmedFirstName = firstName.trim();
    const trimmedLastName = lastName.trim();
    return `${trimmedLastName.toUpperCase()}, ${trimmedFirstName.charAt(0).toUpperCase() + trimmedFirstName.slice(1).toLowerCase()}`;
};
console.log(formatName(" Ephraim"," Ekojawe"));

//Write a function gradeScore(score) that returns a letter grade.
function gradeScore(score) {
    if (score > 100) {
        return "Invalid score";
    }
    if (score >= 70 ) {
        return "A";
    } else if (score >= 60 ) {
        return "B";
    } else if (score >= 50) {
        return "C";
    } else if (score >= 40) {
        return "D";
    } else { (score < 40)
        return "F";
    }
}
console.log(gradeScore(30));

// Write a program using a for loop that prints the multiplication table of 5, from 5×1 up to 5×10.
for (let i = 1; i <= 10; i++) {
    console.log(`5 x ${i} = ${5 * i}`);
};

// an array of students objects with name and score properties. Use map to create a new array.

const students = [
    { name: "Helen", scored: 85 },
    { name: "Ephraim", scored: 72 },
    { name: "Gideon", scored: 60 },
    { name: "Ifeoma", scored: 65 },
    { name: "Michael", scored: 50 }
];
const studentGrades = students.map(student => {
    return `${student.name} scored -${student.scored} Grade:${gradeScore(student.scored)}`;
});
console.log(studentGrades);

