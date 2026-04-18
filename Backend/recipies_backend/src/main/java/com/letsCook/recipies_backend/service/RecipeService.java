package com.letsCook.recipies_backend.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.letsCook.recipies_backend.dto.RecipeDto;
import com.letsCook.recipies_backend.dto.RecipeSearchResponse;
import com.letsCook.recipies_backend.entity.Recipe;
import com.letsCook.recipies_backend.repository.FavouriteRepository;
import com.letsCook.recipies_backend.repository.RecipeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Mono;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class RecipeService {
    
    @Autowired
    private SpoonacularService spoonacularService;
    
    @Autowired
    private RecipeRepository recipeRepository;
    
    @Autowired
    private FavouriteRepository favouriteRepository;
    
    public Mono<RecipeSearchResponse> searchByIngredients(String ingredients, int page, int limit, Long userId) {
        int totalToFetch = Math.min(100, limit * 10);
        
        return spoonacularService.searchByIngredients(ingredients, totalToFetch, 1)
            .map(response -> {
                List<RecipeDto> allRecipes = new ArrayList<>();
                Set<Long> favouriteIds = userId != null ? 
                    favouriteRepository.findRecipeIdsByUserId(userId).stream().collect(Collectors.toSet()) : 
                    Set.of();
                
                if (response.isArray()) {
                    for (JsonNode recipeNode : response) {
                        RecipeDto recipe = mapToRecipeDto(recipeNode, true);
                        recipe.setFavourite(favouriteIds.contains(recipe.getId()));
                        allRecipes.add(recipe);
                    }
                }
                
                int startIndex = (page - 1) * limit;
                int endIndex = Math.min(startIndex + limit, allRecipes.size());
                List<RecipeDto> paginatedResults = startIndex < allRecipes.size() ? 
                    allRecipes.subList(startIndex, endIndex) : new ArrayList<>();
                
                return new RecipeSearchResponse(paginatedResults, allRecipes.size(), page);
            })
            .onErrorReturn(new RecipeSearchResponse(new ArrayList<>(), 0, page));
    }
    
    public Mono<RecipeSearchResponse> searchByName(String query, int page, int limit, Long userId) {
        int offset = (page - 1) * limit;
        
        return spoonacularService.searchByName(query, limit, offset)
            .map(response -> {
                List<RecipeDto> recipes = new ArrayList<>();
                Set<Long> favouriteIds = userId != null ? 
                    favouriteRepository.findRecipeIdsByUserId(userId).stream().collect(Collectors.toSet()) : 
                    Set.of();
                
                JsonNode results = response.get("results");
                if (results != null && results.isArray()) {
                    for (JsonNode recipeNode : results) {
                        RecipeDto recipe = mapToRecipeDto(recipeNode, false);
                        recipe.setFavourite(favouriteIds.contains(recipe.getId()));
                        recipes.add(recipe);
                    }
                }
                
                int totalResults = response.get("totalResults") != null ? 
                    response.get("totalResults").asInt() : 0;
                
                return new RecipeSearchResponse(recipes, totalResults, page);
            })
            .onErrorReturn(new RecipeSearchResponse(new ArrayList<>(), 0, page));
    }
    
    public Mono<RecipeDto> getRecipeDetails(Long id, Long userId) {
        return spoonacularService.getRecipeDetails(id)
            .map(response -> {
                RecipeDto recipe = mapToRecipeDto(response, false);
                if (userId != null) {
                    boolean isFavourite = favouriteRepository.findByUserIdAndRecipeId(userId, id).isPresent();
                    recipe.setFavourite(isFavourite);
                }
                return recipe;
            })
            .onErrorReturn(new RecipeDto());
    }
    
    private RecipeDto mapToRecipeDto(JsonNode node, boolean isIngredientSearch) {
        RecipeDto recipe = new RecipeDto();
        recipe.setId(node.get("id").asLong());
        recipe.setTitle(node.get("title").asText());
        recipe.setImage(node.has("image") ? node.get("image").asText() : null);
        
        if (node.has("summary")) {
            recipe.setSummary(node.get("summary").asText());
        }
        
        if (isIngredientSearch) {
            recipe.setUsedIngredientCount(node.has("usedIngredientCount") ? 
                node.get("usedIngredientCount").asInt() : 0);
            recipe.setMissedIngredientCount(node.has("missedIngredientCount") ? 
                node.get("missedIngredientCount").asInt() : 0);
        } else {
            recipe.setReadyInMinutes(node.has("readyInMinutes") ? 
                node.get("readyInMinutes").asInt() : null);
            recipe.setServings(node.has("servings") ? 
                node.get("servings").asInt() : null);
            recipe.setHealthScore(node.has("healthScore") ? 
                node.get("healthScore").asInt() : null);
        }
        
        return recipe;
    }
}