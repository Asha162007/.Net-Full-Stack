
abstract class Person {

    name: string;
    age: number;
    email: string;

    constructor(name: string, age: number, email: string) {
        this.name = name;
        this.age = age;
        this.email = email;
    }

    abstract displayDetails(): void;
}

// Child class 1
class Student extends Person {

    displayDetails(): void {
        console.log("Student Details");
        console.log("Name:", this.name);
        console.log("Age:", this.age);
        console.log("Email:", this.email);
    }

    study(): void {
        console.log(`${this.name} studies well`);
    }

    writeExam(): void {
        console.log(`${this.name} writes exams`);
    }
}

// Child class 2
class Staff extends Person {

    displayDetails(): void {
        console.log("Staff Details");
        console.log("Name:", this.name);
        console.log("Age:", this.age);
        console.log("Email:", this.email);
    }

    teach(): void {
        console.log(`${this.name} teaches students`);
    }

    evaluate(): void {
        console.log(`${this.name} evaluates papers`);
    }
}

// Child class 3
class Principal extends Person {

    displayDetails(): void {
        console.log("Principal Details");
        console.log("Name:", this.name);
        console.log("Age:", this.age);
        console.log("Email:", this.email);
    }

    manageCollege(): void {
        console.log(`${this.name} manages the college`);
    }

    conductMeeting(): void {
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
