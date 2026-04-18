  import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { Subject, takeUntil } from 'rxjs';
import { HeaderComponent } from '../shared/components/header/header.component';
import { FooterComponent } from '../shared/components/footer/footer.component';
import { RecipeService, Recipe } from '../services/recipe.service';
import { NavigationService } from '../services/navigation.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-recipe-detail',
  standalone: true,
  imports: [CommonModule, HeaderComponent, FooterComponent],
  templateUrl: './recipe-detail.component.html',
  styleUrl: './recipe-detail.component.css'
})
export class RecipeDetailComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  
  recipe: Recipe | any = null;
  loading = false;
  errorMessage = '';
  recipeId: number = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private titleService: Title,
    private recipeService: RecipeService,
    private navigationService: NavigationService,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.route.params.pipe(takeUntil(this.destroy$)).subscribe(params => {
      this.recipeId = +params['id'];
      if (this.recipeId) {
        this.loadRecipeDetails();
      }
    });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadRecipeDetails() {
    this.loading = true;
    this.errorMessage = '';
    
    this.recipeService.getRecipeDetails(this.recipeId)
      .subscribe({
        next: (recipe) => {
          this.recipe = recipe;
          this.titleService.setTitle(`${recipe.title} - Let's Cook`);
          this.loading = false;
        },
        error: (error) => {
          this.loading = false;
          this.errorMessage = error.message || 'Failed to load recipe details';
        }
      });
  }

  goBack() {
    const searchState = this.navigationService.getSearchState();
    if (searchState) {
      this.router.navigate(['/search-results']);
    } else {
      this.router.navigate(['/home']);
    }
  }

  getImageUrl(): string {
    return this.recipe?.image || 'https://via.placeholder.com/600x400?text=No+Image';
  }

  stripHtml(html: string): string {
    if (!html) return '';
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  }

  formatTime(minutes: number): string {
    if (!minutes) return 'N/A';
    if (minutes < 60) return `${minutes} min`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hours}h ${mins}min` : `${hours}h`;
  }

  isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  toggleFavourite(): void {
    if (!this.authService.isLoggedIn()) {
      alert('Please log in to favourite recipes');
      return;
    }

    this.recipeService.toggleFavourite(this.recipe).subscribe({
      next: (response) => {
        this.recipe.isFavourite = response.isFavourite;
      },
      error: (error) => {
        console.error('Error toggling favourite:', error);
        alert('Failed to update favourite status');
      }
    });
  }
}
