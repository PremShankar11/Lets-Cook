import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})

export class LoginComponent implements OnInit {
  username = '';
  password = '';
  errorMessage = '';
  isLoading = false;

  constructor(
    private authService: AuthService,
    private http: HttpClient,
    private titleService: Title,
    private router: Router
  ) {
    // Redirect if already logged in
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/home']);
    }
  }

  ngOnInit() {
    this.titleService.setTitle("Login - Let's Cook");
  }

  onSubmit() {
    console.log('=== FRONTEND LOGIN ATTEMPT ===');
    console.log('Username:', this.username);
    console.log('Password:', this.password);
    
    this.errorMessage = '';
    
    if (!this.username.trim() || !this.password.trim()) {
      this.errorMessage = 'Please enter both username and password';
      return;
    }

    this.isLoading = true;
    
    this.authService.login(this.username, this.password).subscribe({
      next: (success) => {
        console.log('Login result:', success);
        if (success) {
          console.log('Login successful, navigating to home');
          this.router.navigate(['/home']);
        } else {
          console.log('Login failed - invalid credentials');
          this.errorMessage = 'Invalid credentials';
          this.isLoading = false;
        }
      },
      error: (error) => {
        console.error('Login error:', error);
        this.errorMessage = 'Login failed. Please try again.';
        this.isLoading = false;
      }
    });
  }
}
