"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Employee = void 0;
const LogClass_1 = require("../decorators/LogClass");
const Required_1 = require("../decorators/Required");
let Employee = class Employee {
    constructor(id, name, email, salary, role, isActive = true) {
        this.employeeId = id;
        this.employeeName = name;
        this.email = email;
        this.salary = salary;
        this.role = role;
        this.isActive = isActive;
    }
    displayDetails() {
        console.log("Employee ID:", this.employeeId);
        console.log("Name:", this.employeeName);
        console.log("Email:", this.email);
        console.log("Salary:", this.salary);
        console.log("Role:", this.role);
        console.log("Active:", this.isActive);
    }
};
exports.Employee = Employee;
__decorate([
    Required_1.Required
], Employee.prototype, "employeeId", void 0);
__decorate([
    Required_1.Required
], Employee.prototype, "employeeName", void 0);
__decorate([
    Required_1.Required
], Employee.prototype, "email", void 0);
exports.Employee = Employee = __decorate([
    LogClass_1.LogClass
], Employee);
exports.default = Employee;
