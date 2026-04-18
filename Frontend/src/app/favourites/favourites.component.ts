import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { HeaderComponent } from '../shared/components/header/header.component';
import { FooterComponent } from '../shared/components/footer/footer.component';
import { RecipeCardComponent } from '../shared/components/recipe-card/recipe-card.component';
import { RecipeService, Recipe } from '../services/recipe.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-favourites',
  standalone: true,
  imports: [CommonModule, HeaderComponent, FooterComponent, RecipeCardComponent],
  templateUrl: './favourites.component.html',
  styleUrl: './favourites.component.css'
})
export class FavouritesComponent implements OnInit {
  favourites: Recipe[] = [];
  loading = false;
  errorMessage = '';

  constructor(
    private router: Router,
    private titleService: Title,
    private recipeService: RecipeService,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.titleService.setTitle("My Favourites - Let's Cook");
    
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }
    
    this.loadFavourites();
  }

  loadFavourites() {
    this.loading = true;
    this.errorMessage = '';
    
    this.recipeService.getUserFavourites().subscribe({
      next: (favourites) => {
        this.favourites = favourites;
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = error.message || 'Failed to load favourite recipes';
      }
    });
  }

  onFavouriteToggle(recipe: Recipe): void {
    this.recipeService.toggleFavourite(recipe).subscribe({
      next: (response) => {
        if (!response.isFavourite) {
          // Remove from favourites list
          this.favourites = this.favourites.filter(fav => fav.id !== recipe.id);
        }
      },
      error: (error) => {
        console.error('Error toggling favourite:', error);
      }
    });
  }

  onRecipeClick(recipe: Recipe) {
    this.router.navigate(['/recipe', recipe.id]);
  }

  goBack() {
    this.router.navigate(['/home']);
  }

  goToHome() {
    this.router.navigate(['/home']);
  }

  trackByRecipeId(index: number, recipe: Recipe): any {
    return recipe.id || index;
  }
}