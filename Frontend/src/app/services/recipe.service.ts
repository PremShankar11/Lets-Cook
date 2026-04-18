import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AuthService } from './auth.service';

export interface Recipe {
  id: number;
  title: string;
  image: string;
  summary?: string;
  readyInMinutes?: number;
  servings?: number;
  healthScore?: number;
  usedIngredientCount?: number;
  missedIngredientCount?: number;
  isFavourite: boolean;
}

export interface RecipeSearchResponse {
  results: Recipe[];
  totalResults: number;
  currentPage: number;
}

@Injectable({     
  providedIn: 'root'
})

export class RecipeService {
  private baseUrl = 'http://localhost:8080/api/recipes';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  searchByIngredients(ingredients: string, page: number = 1, limit: number = 6): Observable<RecipeSearchResponse> {
    let params = new HttpParams()
      .set('ingredients', ingredients)
      .set('page', page.toString())
      .set('limit', limit.toString());
    
    const userId = this.authService.getCurrentUserId();
    if (userId) {
      params = params.set('userId', userId.toString());
    }
    
    return this.http.get<RecipeSearchResponse>(`${this.baseUrl}/search/ingredients`, { params })
      .pipe(catchError(this.handleError));
  }

  searchByName(query: string, page: number = 1, limit: number = 6): Observable<RecipeSearchResponse> {
    let params = new HttpParams()
      .set('query', query)
      .set('page', page.toString())
      .set('limit', limit.toString());
    
    const userId = this.authService.getCurrentUserId();
    if (userId) {
      params = params.set('userId', userId.toString());
    }
    
    return this.http.get<RecipeSearchResponse>(`${this.baseUrl}/search/name`, { params })
      .pipe(catchError(this.handleError));
  }

  getRecipeDetails(id: number): Observable<Recipe> {
    let params = new HttpParams();
    const userId = this.authService.getCurrentUserId();
    if (userId) {
      params = params.set('userId', userId.toString());
    }
    
    return this.http.get<Recipe>(`${this.baseUrl}/${id}`, { params })
      .pipe(catchError(this.handleError));
  }

  toggleFavourite(recipe: Recipe): Observable<{isFavourite: boolean}> {
    const userId = this.authService.getCurrentUserId();
    if (!userId) {
      return throwError(() => new Error('User must be logged in to favourite recipes'));
    }
    
    const params = new HttpParams().set('userId', userId.toString());
    return this.http.post<{isFavourite: boolean}>(`${this.baseUrl}/favourite`, recipe, { params })
      .pipe(catchError(this.handleError));
  }

  getUserFavourites(): Observable<Recipe[]> {
    const userId = this.authService.getCurrentUserId();
    if (!userId) {
      return throwError(() => new Error('User must be logged in to view favourites'));
    }
    
    const params = new HttpParams().set('userId', userId.toString());
    return this.http.get<Recipe[]>(`${this.baseUrl}/favourites`, { params })
      .pipe(catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'An error occurred while fetching recipes.';
    
    if (error.error instanceof ErrorEvent) {
      errorMessage = `Error: ${error.error.message}`;
    } else {
      switch (error.status) {
        case 401:
          errorMessage = 'Authentication required.';
          break;
        case 403:
          errorMessage = 'Access forbidden.';
          break;
        case 404:
          errorMessage = 'Recipe not found.';
          break;
        case 500:
          errorMessage = 'Server error. Please try again later.';
          break;
        default:
          errorMessage = `Server error: ${error.status}. Please try again later.`;
      }
    }
    
    return throwError(() => new Error(errorMessage));
  }
}