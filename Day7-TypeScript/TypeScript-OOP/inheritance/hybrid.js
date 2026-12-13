"use strict";
class ProjectLead {
    id;
    name;
    salary;
    constructor(id, name, salary) {
        this.id = id;
        this.name = name;
        this.salary = salary;
    }
    displayDetails() {
        console.log("Employee Details");
        console.log(`ID: ${this.id}`);
        console.log(`Name: ${this.name}`);
        console.log(`Salary: ₹${this.salary}`);
    }
    calculateSalary(month) {
        return this.salary * month;
    }
    writeCode() {
        console.log("Developer writes code");
    }
    debugCode() {
        console.log("Developer debugs code");
    }
    manualTesting() {
        console.log("Tester performs manual testing");
    }
    findBug() {
        console.log("Tester finds bugs");
    }
    reviewCode() {
        console.log("Senior developer reviews code");
    }
    designSystem() {
        console.log("Senior developer designs system");
    }
    writeTestScript() {
        console.log("Writing automation test script");
    }
    executeScript() {
        console.log("Executing automation test script");
    }
    assignTask() {
        console.log("Project lead assigns tasks");
    }
    monitorProject() {
        console.log("Project lead monitors project");
    }
    generateReport() {
        console.log("Project lead generates report");
    }
}
const lead = new ProjectLead(101, "Asha", 30000);
lead.displayDetails();
console.log("Total Salary: ₹" + lead.calculateSalary(8));
lead.writeCode();
lead.debugCode();
lead.manualTesting();
lead.findBug();
lead.reviewCode();
lead.designSystem();
lead.writeTestScript();
lead.executeScript();
lead.assignTask();
lead.monitorProject();
lead.generateReport();
