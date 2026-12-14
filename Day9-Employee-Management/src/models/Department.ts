export class Department {

    departmentId: number;
    departmentName: string;
    location?: string;

    constructor(
        id: number,
        name: string,
        location?: string
    ) {
        this.departmentId = id;
        this.departmentName = name;
        this.location = location;
    }

    displayDepartment(): void {
        console.log("Department ID:", this.departmentId);
        console.log("Department Name:", this.departmentName);
        console.log("Location:", this.location ?? "Not specified");
    }
}