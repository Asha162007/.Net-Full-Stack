import { Task } from '../models/task.model';

export const tasks: Task[] = [
  {
    id: 1,
    title: 'Angular Fundamentals',
    description: 'Learn Angular components and directives',
    status: 'Completed'
  },
  {
    id: 2,
    title: 'Employee Management UI',
    description: 'Develop employee dashboard',
    status: 'In Progress'
  },
  {
    id: 3,
    title: 'Authentication',
    description: 'Implement login functionality',
    status: 'Pending'
  },
  {
    id: 4,
    title: 'Routing',
    description: 'Implement protected routes',
    status: 'In Progress'
  },
  {
    id: 5,
    title: 'Testing',
    description: 'Test application functionality',
    status: 'Pending'
  }
];