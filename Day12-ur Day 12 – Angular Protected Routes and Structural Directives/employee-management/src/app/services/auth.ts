import { Injectable } from '@angular/core';

export interface User {
  email: string;
  password: string;
  role: 'ADMIN' | 'EMPLOYEE';
  employeeId?: number;
}

@Injectable({
  providedIn: 'root'
})
export class Auth {

  private users: User[] = [
    {
      email: 'admin@gmail.com',
      password: 'Admin@123',
      role: 'ADMIN'
    },
    {
      email: 'employee@gmail.com',
      password: 'Employee@123',
      role: 'EMPLOYEE',
      employeeId: 101
    }
  ];

  login(email: string, password: string): boolean {

    const user = this.users.find(
      u => u.email === email && u.password === password
    );

    if (user) {
      localStorage.setItem('loggedInUser', JSON.stringify(user));
      return true;
    }

    return false;
  }

  getUser(): User | null {
    const user = localStorage.getItem('loggedInUser');

    return user ? JSON.parse(user) : null;
  }

  isLoggedIn(): boolean {
    return this.getUser() !== null;
  }

  getRole(): string | null {
    return this.getUser()?.role || null;
  }

  logout(): void {
    localStorage.removeItem('loggedInUser');
  }
}