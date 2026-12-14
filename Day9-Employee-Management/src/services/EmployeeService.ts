import Employee from "../models/Employee";

import { LogMethod } from './../decorators/LogMethod';

export class EmployeeService {

    employees: Employee[] = [];

    @LogMethod
    addEmployee(employee: Employee): void {

        this.employees.push(employee);

        console.log("Employee Added Successfully!");
    }

    @LogMethod
    updateSalary(id: number, newSalary: number): void {

        const employee = this.employees.find(
            emp => emp.employeeId === id
        );

        if (employee) {
            employee.salary = newSalary;
            console.log("Salary Updated Successfully!");
        } else {
            console.log("Employee Not Found!");
        }
    }

    displayEmployees(): void {

        console.log("\n----- Employee List -----");

        this.employees.forEach(employee => {
            employee.displayDetails();
            console.log("---------------------");
        });
    }
}