import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface SearchState {
  query: string;
  searchType: 'ingredients' | 'name';
  currentPage: number;
  results: any[];
  totalResults: number;
  scrollPosition?: number;
}

@Injectable({
  providedIn: 'root'
})

export class NavigationService {
  private searchStateSubject = new BehaviorSubject<SearchState | null>(null);
  public searchState$ = this.searchStateSubject.asObservable();

  setSearchState(state: SearchState): void {
    this.searchStateSubject.next(state);
  }

  getSearchState(): SearchState | null {
    return this.searchStateSubject.value;
  }

  clearSearchState(): void {
    this.searchStateSubject.next(null);
  }
}