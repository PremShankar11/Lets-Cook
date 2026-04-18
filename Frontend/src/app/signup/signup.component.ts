import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent implements OnInit {
  username = '';
  password = '';
  email = '';
  errorMessage = '';
  isLoading = false;

  constructor(
    private http: HttpClient,
    private titleService: Title,
    private router: Router
  ) {}

  ngOnInit() {
    this.titleService.setTitle("Sign Up - Let's Cook");
  }

  onSubmit() {
    this.errorMessage = '';
    
    if (!this.username.trim() || !this.password.trim() || !this.email.trim()) {
      this.errorMessage = 'Please fill in all fields';
      return;
    }

    this.isLoading = true;
    
    const userData = {
      username: this.username,
      password: this.password,
      email: this.email
    };

    this.http.post('http://localhost:8080/api/auth/register', userData).subscribe({
      next: (response: any) => {
        alert('Account created successfully! Please login.');
        this.router.navigate(['/login']);
      },
      error: (error) => {
        this.errorMessage = error.error?.error || 'Registration failed';
        this.isLoading = false;
      }
    });
  }
}