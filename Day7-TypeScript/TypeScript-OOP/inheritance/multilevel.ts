let student1 = new Student("Asha", 18, "asha@gmail.com");

student1.displayDetails();
student1.study();
student1.writeExam();

console.log("----------------");

// Staff object
let staff1 = new Staff("Mamatha", 30, "mamatha@gmail.com");

staff1.displayDetails();
staff1.teach();
staff1.evaluate();

console.log("----------------");

// Principal object
let principal1 = new Principal("Teja", 45, "teja@gmail.com");

principal1.displayDetails();
principal1.manageCollege();
principal1.conductMeeting();

export {};