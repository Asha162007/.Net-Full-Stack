import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { employees } from '../../data/employee-data';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-employee-list',
  imports: [CommonModule],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css'
})
export class EmployeeList {

  allEmployees = employees;

  showEmployees: boolean = true;

  toggleEmployees() {
    this.showEmployees = !this.showEmployees;
  }
}