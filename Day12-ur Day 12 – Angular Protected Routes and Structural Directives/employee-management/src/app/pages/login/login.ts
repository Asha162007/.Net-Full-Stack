import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  email: string = 'employee@gmail.com';
  password: string = 'Employee@123';
  errorMessage: string = '';

  constructor(
    private authService: Auth,
    private router: Router
  ) {}

  login() {
    const success = this.authService.login(this.email, this.password);

    if (success) {
      const role = this.authService.getRole();

      if (role === 'ADMIN') {
        this.router.navigate(['/admin/dashboard']);
      } else if (role === 'EMPLOYEE') {
        this.router.navigate(['/employee/dashboard']);
      }
    } else {
      this.errorMessage = 'Invalid email or password!';
    }
  }
}