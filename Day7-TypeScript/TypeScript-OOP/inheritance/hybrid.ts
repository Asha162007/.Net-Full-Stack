interface Employee {
    id: number;
    name: string;
    salary: number;

    displayDetails(): void;
    calculateSalary(month: number): number;
}
interface Developer extends Employee {
    writeCode(): void;
    debugCode(): void;
}

interface Tester extends Employee {
    manualTesting(): void;
    findBug(): void;
}
interface SeniorDeveloper extends Developer {
    reviewCode(): void;
    designSystem(): void;
}

interface AutomationTester extends Tester {
    writeTestScript(): void;
    executeScript(): void;
}
class ProjectLead implements SeniorDeveloper, AutomationTester {

    id: number;
    name: string;
    salary: number;

    constructor(id: number, name: string, salary: number) {
        this.id = id;
        this.name = name;
        this.salary = salary;
    }

    displayDetails(): void {
        console.log("Employee Details");
        console.log(`ID: ${this.id}`);
        console.log(`Name: ${this.name}`);
        console.log(`Salary: ₹${this.salary}`);
    }

    calculateSalary(month: number): number {
        return this.salary * month;
    }
    writeCode(): void {
        console.log("Developer writes code");
    }

    debugCode(): void {
        console.log("Developer debugs code");
    }
    manualTesting(): void {
        console.log("Tester performs manual testing");
    }

    findBug(): void {
        console.log("Tester finds bugs");
    }
    reviewCode(): void {
        console.log("Senior developer reviews code");
    }

    designSystem(): void {
        console.log("Senior developer designs system");
    }
    writeTestScript(): void {
        console.log("Writing automation test script");
    }

    executeScript(): void {
        console.log("Executing automation test script");
    }
    assignTask(): void {
        console.log("Project lead assigns tasks");
    }

    monitorProject(): void {
        console.log("Project lead monitors project");
    }

    generateReport(): void {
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
