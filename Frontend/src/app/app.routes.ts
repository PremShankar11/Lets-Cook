import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';
import { SearchResultsComponent } from './search-results/search-results.component';
import { RecipeDetailComponent } from './recipe-detail/recipe-detail.component';
import { FavouritesComponent } from './favourites/favourites.component';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'home', component: HomeComponent },
  { 
    path: 'search-results', 
    component: SearchResultsComponent, 
    canActivate: [AuthGuard],
    data: { prerender: false }
  },
  { 
    path: 'recipe/:id', 
    component: RecipeDetailComponent, 
    canActivate: [AuthGuard],
    data: { prerender: false }
  },
  { 
    path: 'favourites', 
    component: FavouritesComponent, 
    canActivate: [AuthGuard],
    data: { prerender: false }
  },
  { path: '**', redirectTo: '/login' }
];
