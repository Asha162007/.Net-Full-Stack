import { LogClass } from "../decorators/LogClass";
import { Required } from "../decorators/Required";

export interface EmployeeDetails {
    id: number;
    name: string;
    email: string;
    salary: number;
    isActive: boolean;
}

export type EmployeeRole = "Developer" | "Tester" | "Manager";

@LogClass
export class Employee {

    @Required
    employeeId!: number;

    @Required
    employeeName!: string;

    @Required
    email!: string;

    salary: number;
    role: EmployeeRole;
    isActive: boolean;

    constructor(
        id: number,
        name: string,
        email: string,
        salary: number,
        role: EmployeeRole,
        isActive: boolean = true
    ) {
        this.employeeId = id;
        this.employeeName = name;
        this.email = email;
        this.salary = salary;
        this.role = role;
        this.isActive = isActive;
    }

    displayDetails(): void {
        console.log("Employee ID:", this.employeeId);
        console.log("Name:", this.employeeName);
        console.log("Email:", this.email);
        console.log("Salary:", this.salary);
        console.log("Role:", this.role);
        console.log("Active:", this.isActive);
    }
}

export default Employee;