package com.letsCook.recipies_backend.controller;

import com.letsCook.recipies_backend.dto.RecipeDto;
import com.letsCook.recipies_backend.dto.RecipeSearchResponse;
import com.letsCook.recipies_backend.service.FavouriteService;
import com.letsCook.recipies_backend.service.RecipeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Mono;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/recipes")
@CrossOrigin(origins = "http://localhost:4200")
public class RecipeController {
    
    @Autowired
    private RecipeService recipeService;
    
    @Autowired
    private FavouriteService favouriteService;
    
    @GetMapping("/search/ingredients")
    public Mono<RecipeSearchResponse> searchByIngredients(
            @RequestParam String ingredients,
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "6") int limit,
            @RequestParam(required = false) Long userId) {
        return recipeService.searchByIngredients(ingredients, page, limit, userId);
    }
    
    @GetMapping("/search/name")
    public Mono<RecipeSearchResponse> searchByName(
            @RequestParam String query,
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "6") int limit,
            @RequestParam(required = false) Long userId) {
        return recipeService.searchByName(query, page, limit, userId);
    }
    
    @GetMapping("/{id}")
    public Mono<RecipeDto> getRecipeDetails(
            @PathVariable Long id,
            @RequestParam(required = false) Long userId) {
        return recipeService.getRecipeDetails(id, userId);
    }
    
    @PostMapping("/favourite")
    public ResponseEntity<Map<String, Object>> toggleFavourite(
            @RequestParam Long userId,
            @RequestBody RecipeDto recipe) {
        boolean isFavourite = favouriteService.toggleFavourite(userId, recipe);
        return ResponseEntity.ok(Map.of("isFavourite", isFavourite));
    }
    
    @GetMapping("/favourites")
    public ResponseEntity<List<RecipeDto>> getUserFavourites(@RequestParam Long userId) {
        List<RecipeDto> favourites = favouriteService.getUserFavourites(userId);
        return ResponseEntity.ok(favourites);
    }
}