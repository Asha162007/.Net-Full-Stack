"use strict";
class Person {
    name;
    age;
    email;
    constructor(name, age, email) {
        this.name = name;
        this.age = age;
        this.email = email;
    }
}
// Child class 1
class Student extends Person {
    displayDetails() {
        console.log("Student Details");
        console.log("Name:", this.name);
        console.log("Age:", this.age);
        console.log("Email:", this.email);
    }
    study() {
        console.log(`${this.name} studies well`);
    }
    writeExam() {
        console.log(`${this.name} writes exams`);
    }
}
// Child class 2
class Staff extends Person {
    displayDetails() {
        console.log("Staff Details");
        console.log("Name:", this.name);
        console.log("Age:", this.age);
        console.log("Email:", this.email);
    }
    teach() {
        console.log(`${this.name} teaches students`);
    }
    evaluate() {
        console.log(`${this.name} evaluates papers`);
    }
}
// Child class 3
class Principal extends Person {
    displayDetails() {
        console.log("Principal Details");
        console.log("Name:", this.name);
        console.log("Age:", this.age);
        console.log("Email:", this.email);
    }
    manageCollege() {
        console.log(`${this.name} manages the college`);
    }
    conductMeeting() {
        console.log(`${this.name} conducts meetings`);
    }
}
// Student object
let s1 = new Student("Asha", 18, "asha@gmail.com");
s1.displayDetails();
s1.study();
s1.writeExam();
console.log("-----------------------");
// Staff object
let st1 = new Staff("Mamatha", 30, "mamatha@gmail.com");
st1.displayDetails();
st1.teach();
st1.evaluate();
console.log("-----------------------");
// Principal object
let p1 = new Principal("Teja", 45, "teja@gmail.com");
p1.displayDetails();
p1.manageCollege();
p1.conductMeeting();
