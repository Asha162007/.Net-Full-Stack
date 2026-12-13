
console.log(" STUDENT INFORMATION MANAGEMENT");


console.log("\n1. JAVASCRIPT TOKENS");

let studentName = "Asha Yaramala";
let studentAge = 21;
let studentBranch = "Information Technology";
let isStudent = true;


let nextYearAge = studentAge + 1;



console.log("Student Name:", studentName);
console.log("Student Age:", studentAge);
console.log("Student Branch:", studentBranch);
console.log("Is Student:", isStudent);
console.log("Next Year Age:", nextYearAge);

console.log("\n2. VARIABLES");

var college = "SRGEC";
var college = "SRGEC Gudlavalleru";
college = "SRGEC Engineering College";

console.log("Var College:", college);

let semester = 8;
semester = 7;

console.log("Let Semester:", semester);

const graduationYear = 2027;

console.log("Const Graduation Year:", graduationYear);

{
    var varExample = "Var is function scoped";
    let letExample = "Let is block scoped";
    const constExample = "Const is block scoped";

    console.log(varExample);
    console.log(letExample);
    console.log(constExample);
}

console.log("Var outside block:", varExample);


console.log("\n3. HOISTING");


console.log("Var before declaration:", hoistedVar);

var hoistedVar = "Var Hoisting Example";

console.log("Var after declaration:", hoistedVar);
try {
    console.log(hoistedLet);
} catch (error) {
    console.log("Let Hoisting:", error.name);
}

let hoistedLet = "Let Hoisting Example";

console.log("Let after declaration:", hoistedLet);


try {
    console.log(hoistedConst);
} catch (error) {
    console.log("Const Hoisting:", error.name);
}

const hoistedConst = "Const Hoisting Example";

console.log("Const after declaration:", hoistedConst);



console.log("\n4. DATA TYPES");

let marks = 92.5;                       
let name = "Asha";                      
let passed = true;                     
let result;                            
let attendance = null;                  
let bigNumber = 12345678901234567890n;  
let uniqueId = Symbol("studentId");     

let student = {
    name: "Asha",
    rollNumber: 5,
    branch: "IT",
    college: "SRGEC"
};                                      // Object

console.log("Number:", marks, typeof marks);
console.log("String:", name, typeof name);
console.log("Boolean:", passed, typeof passed);
console.log("Undefined:", result, typeof result);
console.log("Null:", attendance, typeof attendance);
console.log("BigInt:", bigNumber, typeof bigNumber);
console.log("Symbol:", uniqueId, typeof uniqueId);
console.log("Object:", student, typeof student);


console.log("\n5. ARRAY METHODS");

let students = [
    "Asha",
    "Mamatha",
    "Teja",
    "Anusha",
    "Suresh",
    "Priya",
    "Ravi",
    "Kiran",
    "Divya",
    "Arjun"
];

console.log("Original Array:", students);

students.push("Meena");
console.log("1. After push():", students);

students.pop();
console.log("2. After pop():", students);

students.shift();
console.log("3. After shift():", students);

students.unshift("Asha");
console.log("4. After unshift():", students);
let selectedStudents = students.slice(1, 4);
console.log("5. Slice:", selectedStudents);
console.log("Original after slice:", students);


let removedStudents = students.splice(2, 1, "Rahul");

console.log("6. Removed Students:", removedStudents);
console.log("After splice():", students);


console.log("7. Index of Teja:", students.indexOf("Teja"));

console.log("8. Includes Asha:", students.includes("Asha"));

let studentList = students.join(", ");
console.log("9. Joined Students:", studentList);

let newStudents = ["Pooja", "Manoj"];

let allStudents = students.concat(newStudents);

console.log("10. Concatenated Array:", allStudents);

let reversedStudents = [...students].reverse();

console.log("11. Reversed Array:", reversedStudents);

let sortedStudents = [...students].sort();

console.log("12. Sorted Array:", sortedStudents);

console.log("13. forEach() - Student Names:");

students.forEach(function(student, index) {
    console.log(index + 1, student);
});

let upperCaseStudents = students.map(function(student) {
    return student.toUpperCase();
});

console.log("14. Map - Uppercase Names:", upperCaseStudents);

let filteredStudents = students.filter(function(student) {
    return student.length > 5;
});

console.log("15. Filter - Names with more than 5 letters:", filteredStudents);

let foundStudent = students.find(function(student) {
    return student.startsWith("A");
});

console.log("16. Find - First name starting with A:", foundStudent);

console.log("\n6. DISPLAY STUDENT INFORMATION");

const output = document.getElementById("output");

output.innerHTML = `
    <h3>Student Information</h3>
    <p><strong>Name:</strong> ${student.name}</p>
    <p><strong>Roll Number:</strong> ${student.rollNumber}</p>
    <p><strong>Branch:</strong> ${student.branch}</p>
    <p><strong>College:</strong> ${student.college}</p>

    <h3>Student Names</h3>
    <p>${students.join(", ")}</p>

    <h3>Uppercase Student Names</h3>
    <p>${upperCaseStudents.join(", ")}</p>

    <h3>Sorted Student Names</h3>
    <p>${sortedStudents.join(", ")}</p>

    <h3>Filtered Student Names</h3>
    <p>${filteredStudents.join(", ")}</p>

    <h3>Found Student</h3>
    <p>${foundStudent ?? "No student found"}</p>
`;

console.log("\nApplication Executed Successfully!");
