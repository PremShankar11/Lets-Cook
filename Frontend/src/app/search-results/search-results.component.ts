import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { Subject, takeUntil } from 'rxjs';
import { HeaderComponent } from '../shared/components/header/header.component';
import { FooterComponent } from '../shared/components/footer/footer.component';
import { RecipeCardComponent } from '../shared/components/recipe-card/recipe-card.component';
import { RecipeService, Recipe } from '../services/recipe.service';
import { NavigationService, SearchState } from '../services/navigation.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-search-results',
  standalone: true,
  imports: [CommonModule, FormsModule, HeaderComponent, FooterComponent, RecipeCardComponent],
  templateUrl: './search-results.component.html',
  styleUrl: './search-results.component.css'
})

export class SearchResultsComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  
  searchQuery = '';
  searchType: 'ingredients' | 'name' = 'name';
  recipes: any[] = [];
  loading = false;
  currentPage = 1;
  totalResults = 0;
  recipesPerPage = 6;
  errorMessage = '';
  
  // New search properties
  newSearchQuery = '';
  newSearchType: 'ingredients' | 'name' = 'name';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private titleService: Title,
    private recipeService: RecipeService,
    private navigationService: NavigationService,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.route.queryParams.pipe(takeUntil(this.destroy$)).subscribe(params => {
      if (params['query'] && params['type']) {
        this.searchQuery = params['query'];
        this.searchType = params['type'];
        this.currentPage = 1;
        // Initialize new search with current values
        this.newSearchQuery = this.searchQuery;
        this.newSearchType = this.searchType;
        this.updatePageTitle();
        this.performSearch();
      } else {
        // Check if we have saved state
        const savedState = this.navigationService.getSearchState();
        if (savedState) {
          this.restoreSearchState(savedState);
        } else {
          this.router.navigate(['/home']);
        }
      } 
    });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private restoreSearchState(state: SearchState) {
    this.searchQuery = state.query;
    this.searchType = state.searchType;
    this.currentPage = state.currentPage;
    this.recipes = state.results;
    this.totalResults = state.totalResults;
    
    // Initialize new search with current values
    this.newSearchQuery = this.searchQuery;
    this.newSearchType = this.searchType;
    
    // Restore scroll position
    if (state.scrollPosition) {
      setTimeout(() => {
        window.scrollTo(0, state.scrollPosition!);
      }, 100);
    }
  }

  private saveSearchState() {
    const state: SearchState = {
      query: this.searchQuery,
      searchType: this.searchType,
      currentPage: this.currentPage,
      results: this.recipes,
      totalResults: this.totalResults,
      scrollPosition: window.scrollY
    };
    this.navigationService.setSearchState(state);
  }

  performSearch() {
    if (!this.searchQuery || !this.searchQuery.trim()) {
      this.errorMessage = 'Please enter a search query';
      return;
    }
    
    this.loading = true;
    this.errorMessage = '';
    
    if (this.searchType === 'ingredients') {
      this.searchByIngredients();
    } else {
      this.searchByName();
    }
  }

  searchByIngredients() {
    this.recipeService.searchByIngredients(this.searchQuery, this.currentPage, this.recipesPerPage)
      .subscribe({
        next: (data) => {
          this.recipes = data?.results || [];
          this.totalResults = data?.totalResults || 0;
          this.loading = false;
          window.scrollTo(0, 0);  
        },
        error: (error) => {
          this.loading = false;
          this.recipes = [];
          this.errorMessage = error.message || 'Failed to search recipes';
        }
      });
  }

  searchByName() {
    this.recipeService.searchByName(this.searchQuery, this.currentPage, this.recipesPerPage)
      .subscribe({
        next: (data) => {
          this.recipes = data?.results || [];
          this.totalResults = data?.totalResults || 0;
          this.loading = false;
          window.scrollTo(0, 0);
        },
        error: (error) => {
          this.loading = false;
          this.recipes = [];
          this.errorMessage = error.message || 'Failed to search recipes';
        }
      });
  }

  nextPage() {
    if (this.currentPage * this.recipesPerPage < this.totalResults) {
      this.currentPage++;
      this.performSearch();
    }
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.performSearch();
    }
  }

  onRecipeClick(recipe: any) {
    this.saveSearchState();
    this.router.navigate(['/recipe', recipe.id]);
  }

  goBack() {
    this.router.navigate(['/home']);
  }

  get totalPages(): number {
    return Math.ceil(this.totalResults / this.recipesPerPage);
  }

  get showPagination(): boolean {
    return this.totalResults > this.recipesPerPage;
  }

  trackByRecipeId(index: number, recipe: any): any {
    return recipe.id || index;
  }

  private updatePageTitle() {
    const searchTypeText = this.searchType === 'ingredients' ? 'Ingredients' : 'Recipe';
    this.titleService.setTitle(`${searchTypeText} Search Results - Let's Cook`);
  }

  // New search methods
  setNewSearchType(type: 'ingredients' | 'name') {
    this.newSearchType = type;
  }

  performNewSearch() {
    if (!this.newSearchQuery.trim()) return;
    
    this.router.navigate(['/search-results'], {
      queryParams: {
        query: this.newSearchQuery,
        type: this.newSearchType
      }
    });
  }

  onFavouriteToggle(recipe: Recipe): void {
    this.recipeService.toggleFavourite(recipe).subscribe({
      next: (response) => {
        recipe.isFavourite = response.isFavourite;
      },
      error: (error) => {
        console.error('Error toggling favourite:', error);
      }
    });
  }

  // Make Math available in template
  Math = Math;
}
