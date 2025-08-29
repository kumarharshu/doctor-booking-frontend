import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  isLoginMode: boolean = true; // toggle between login and signup
  formData: any = {};           // form data object

  constructor(private authService: AuthService, private router: Router) { }

  // Toggle between Login and Signup mode
  toggleMode() {
    this.isLoginMode = !this.isLoginMode;
    this.formData = {}; // reset form data
  }

  // Submit form data to backend
  submit() {
    if (this.isLoginMode) {
      // Login
      this.authService.login(this.formData).subscribe({
        next: (res) => {
          console.log('Login successful', res);
          // Optional: store patient info in localStorage for session
          localStorage.setItem('patient', JSON.stringify(res));
          // Navigate to dashboard
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          console.error('Login error', err);
          alert('Invalid email or password!');
        }
      });
    } else {
      // Signup
      this.authService.signup(this.formData).subscribe({
        next: (res) => {
          console.log('Signup successful', res);
          alert('Signup successful! You can now login.');
          this.isLoginMode = true; // switch to login mode
        },
        error: (err) => {
          console.error('Signup error', err);
          alert('Signup failed! Please try again.');
        }
      });
    }
  }
}
