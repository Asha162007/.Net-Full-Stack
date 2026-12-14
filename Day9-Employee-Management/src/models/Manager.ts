
import Employee from "./Employee";

export class Manager extends Employee {

    teamSize: number;

    constructor(
        id: number,
        name: string,
        email: string,
        salary: number,
        teamSize: number
    ) {
        super(id, name, email, salary, "Manager");

        this.teamSize = teamSize;
    }

    displayTeam(): void {
        console.log("Manager:", this.employeeName);
        console.log("Team Size:", this.teamSize);
    }
}

export default Manager;
