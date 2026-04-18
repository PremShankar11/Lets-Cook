import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Recipe } from '../../../services/recipe.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-recipe-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './recipe-card.component.html',
  styleUrl: './recipe-card.component.css'
})
export class RecipeCardComponent {
  @Input() recipe: Recipe | any;
  @Input() searchType: 'ingredients' | 'name' | null = 'name';
  @Input() showHeartIcon: boolean = true;
  @Output() favouriteToggle = new EventEmitter<Recipe>();

  constructor(private authService: AuthService) {}

  getImageUrl(): string {
    return this.recipe?.image || 'https://via.placeholder.com/300x200?text=No+Image';
  }

  onHeartClick(event: Event): void {
    event.stopPropagation();
    if (!this.authService.isLoggedIn()) {
      alert('Please log in to favourite recipes');
      return;
    }
    this.favouriteToggle.emit(this.recipe);
  }

  stripHtml(html: string): string {
    if (!html) return '';
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  }

  truncateText(text: string, maxLength: number = 120): string {
    if (!text) return '';
    const cleanText = this.stripHtml(text);
    return cleanText.length > maxLength ? cleanText.substring(0, maxLength) + '...' : cleanText;
  }
}
