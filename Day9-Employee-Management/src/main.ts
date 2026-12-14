import Employee from "./models/Employee";
import { Department } from "./models/Department";
import Manager from "./models/Manager";
import { EmployeeService } from "./services/EmployeeService";

const service = new EmployeeService()
const emp1 = new Employee(
    101,
    "Asha",
    "asha@gmail.com",
    30000,
    "Developer"
);

const emp2 = new Employee(
    102,
    "Rahul",
    "rahul@gmail.com",
    25000,
    "Tester"
);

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
const dept = new Department(
    1,
    "Information Technology",
    "Hyderabad"
);

console.log("\n----- Department Details -----");
dept.displayDepartment();

// Create Manager
const manager = new Manager(
    103,
    "Priya",
    "priya@gmail.com",
    60000,
    5
);
manager.displayDetails();
manager.displayTeam();