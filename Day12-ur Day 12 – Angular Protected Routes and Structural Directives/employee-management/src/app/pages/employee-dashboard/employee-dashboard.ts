
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { Auth } from '../../services/auth';
import { Employee } from '../../models/employee.model';

import { employees } from '../../data/employee-data';
import { tasks } from '../../data/task-data';

@Component({
  selector: 'app-employee-dashboard',
  imports: [CommonModule],
  templateUrl: './employee-dashboard.html',
  styleUrl: './employee-dashboard.css'
})
export class EmployeeDashboard {

  employee: Employee | undefined;

  employeeTasks = tasks;

  constructor(
    private authService: Auth,
    private router: Router
  ) {

    const user = this.authService.getUser();

    this.employee = employees.find(
      emp => emp.id === user?.employeeId
    );

  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

}
