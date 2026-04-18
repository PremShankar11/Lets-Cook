package com.letsCook.recipies_backend.service;

import com.letsCook.recipies_backend.dto.RecipeDto;
import com.letsCook.recipies_backend.entity.Favourite;
import com.letsCook.recipies_backend.entity.Recipe;
import com.letsCook.recipies_backend.entity.User;
import com.letsCook.recipies_backend.repository.FavouriteRepository;
import com.letsCook.recipies_backend.repository.RecipeRepository;
import com.letsCook.recipies_backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class FavouriteService {
    
    @Autowired
    private FavouriteRepository favouriteRepository;
    
    @Autowired
    private RecipeRepository recipeRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Transactional
    public boolean toggleFavourite(Long userId, RecipeDto recipeDto) {
        try {
            System.out.println("=== TOGGLE FAVOURITE ===");
            System.out.println("User ID: " + userId);
            System.out.println("Recipe ID: " + recipeDto.getId());
            
            User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
            
            Optional<Favourite> existingFavourite = favouriteRepository
                .findByUserIdAndRecipeId(userId, recipeDto.getId());
            
            if (existingFavourite.isPresent()) {
                System.out.println("Removing from favourites");
                favouriteRepository.delete(existingFavourite.get());
                return false;
            } else {
                System.out.println("Adding to favourites");
                Recipe recipe = recipeRepository.findById(recipeDto.getId())
                    .orElseGet(() -> {
                        Recipe newRecipe = new Recipe();
                        newRecipe.setId(recipeDto.getId());
                        newRecipe.setTitle(recipeDto.getTitle());
                        newRecipe.setImage(recipeDto.getImage());
                        newRecipe.setSummary(recipeDto.getSummary());
                        newRecipe.setReadyInMinutes(recipeDto.getReadyInMinutes());
                        newRecipe.setServings(recipeDto.getServings());
                        newRecipe.setHealthScore(recipeDto.getHealthScore());
                        newRecipe.setUsedIngredientCount(recipeDto.getUsedIngredientCount());
                        newRecipe.setMissedIngredientCount(recipeDto.getMissedIngredientCount());
                        return recipeRepository.save(newRecipe);
                    });
                
                Favourite favourite = new Favourite();
                favourite.setUser(user);
                favourite.setRecipe(recipe);
                favouriteRepository.save(favourite);
                System.out.println("Favourite saved successfully");
                return true;
            }
        } catch (Exception e) {
            System.out.println("Error toggling favourite: " + e.getMessage());
            e.printStackTrace();
            throw e;
        }
    }
    
    public List<RecipeDto> getUserFavourites(Long userId) {
        return favouriteRepository.findByUserIdWithRecipe(userId)
            .stream()
            .map(favourite -> {
                Recipe recipe = favourite.getRecipe();
                RecipeDto dto = new RecipeDto();
                dto.setId(recipe.getId());
                dto.setTitle(recipe.getTitle());
                dto.setImage(recipe.getImage());
                dto.setSummary(recipe.getSummary());
                dto.setReadyInMinutes(recipe.getReadyInMinutes());
                dto.setServings(recipe.getServings());
                dto.setHealthScore(recipe.getHealthScore());
                dto.setUsedIngredientCount(recipe.getUsedIngredientCount());
                dto.setMissedIngredientCount(recipe.getMissedIngredientCount());
                dto.setFavourite(true);
                return dto;
            })
            .collect(Collectors.toList());
    }
}