"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Employee_1 = __importDefault(require("./models/Employee"));
const Department_1 = require("./models/Department");
const Manager_1 = __importDefault(require("./models/Manager"));
const EmployeeService_1 = require("./services/EmployeeService");
const service = new EmployeeService_1.EmployeeService();
const emp1 = new Employee_1.default(101, "Asha", "asha@gmail.com", 30000, "Developer");
const emp2 = new Employee_1.default(102, "Rahul", "rahul@gmail.com", 25000, "Tester");
// Add Employees
service.addEmployee(emp1);
service.addEmployee(emp2);
// Display Employees
service.displayEmployees();
// Update Salary
service.updateSalary(101, 40000);
// Display Updated Employees
service.displayEmployees();
// Create Department
const dept = new Department_1.Department(1, "Information Technology", "Hyderabad");
console.log("\n----- Department Details -----");
dept.displayDepartment();
// Create Manager
const manager = new Manager_1.default(103, "Priya", "priya@gmail.com", 60000, 5);
manager.displayDetails();
manager.displayTeam();
