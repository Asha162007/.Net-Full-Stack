"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Department = void 0;
class Department {
    constructor(id, name, location) {
        this.departmentId = id;
        this.departmentName = name;
        this.location = location;
    }
    displayDepartment() {
        console.log("Department ID:", this.departmentId);
        console.log("Department Name:", this.departmentName);
        console.log("Location:", this.location ?? "Not specified");
    }
}
exports.Department = Department;
