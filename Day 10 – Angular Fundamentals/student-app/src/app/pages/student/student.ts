import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-student',
  imports: [CommonModule],
  templateUrl: './student.html',
  styleUrl: './student.css'
})
export class Student {
  allStudent = [
  { Name: 'Asha', Age: 21, Course: 'Angular' },
  { Name: 'Rahul', Age: 22, Course: 'Java' },
  { Name: 'Priya', Age: 20, Course: 'Python' }
];

}