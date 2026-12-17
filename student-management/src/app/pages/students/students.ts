import { Component } from '@angular/core';
import { StudentCard } from '../../components/student-card/student-card';
import { StudentType } from '../../models/student';
import { students } from '../../models/student-data';

@Component({
  selector: 'app-students',
  imports: [StudentCard],
  templateUrl: './students.html',
  styleUrl: './students.css',
})
export class Students {

  allStudents: StudentType[] = students;

}