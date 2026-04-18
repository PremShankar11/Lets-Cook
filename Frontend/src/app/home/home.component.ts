import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { HeaderComponent } from '../shared/components/header/header.component';
import { FooterComponent } from '../shared/components/footer/footer.component';
import { AuthService } from '../services/auth.service';
import { NavigationService } from '../services/navigation.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, HeaderComponent, FooterComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('0.6s ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ]),
    trigger('slideInLeft', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(-50px)' }),
        animate('0.6s 0.2s ease-out', style({ opacity: 1, transform: 'translateX(0)' }))
      ])
    ]),
    trigger('slideInRight', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(50px)' }),
        animate('0.6s 0.4s ease-out', style({ opacity: 1, transform: 'translateX(0)' }))
      ])
    ]),
    trigger('slideInUp', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(30px)' }),
        animate('0.5s ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ]
})
export class HomeComponent implements OnInit {
  searchType: 'ingredients' | 'name' | null = null;
  searchQuery = '';
  currentUser: string | null = null;
  isAnimating = false;

  constructor(
    private authService: AuthService,
    private navigationService: NavigationService,
    private titleService: Title,
    private router: Router
  ) {}

  ngOnInit() {
    this.titleService.setTitle("Let's Cook - Find Your Perfect Recipe");
    
    this.authService.currentUser$.subscribe((user) => {
      this.currentUser = user ? user.username : null;
    });
    
    // Clear any previous search state when returning to home
    this.navigationService.clearSearchState();
  }

  selectSearchType(type: 'ingredients' | 'name') {
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }
    
    this.isAnimating = true;
    
    setTimeout(() => {
      this.searchType = type;
      this.searchQuery = '';
      this.isAnimating = false;
    }, 300);
  }

  onSearch() {
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }
    
    if (!this.searchQuery.trim() || !this.searchType) return;
    
    // Navigate to search results with query parameters
    this.router.navigate(['/search-results'], {
      queryParams: {
        query: this.searchQuery,
        type: this.searchType
      }
    });
  }

  backToSelection() {
    this.isAnimating = true;
    
    setTimeout(() => {
      this.searchType = null;
      this.searchQuery = '';
      this.isAnimating = false;
    }, 200);
  }

  get placeholderText(): string {
    return this.searchType === 'ingredients' 
      ? 'Enter ingredients separated by commas (e.g., chicken, rice, tomato)'
      : 'Enter recipe name (e.g., pasta carbonara)';
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}
