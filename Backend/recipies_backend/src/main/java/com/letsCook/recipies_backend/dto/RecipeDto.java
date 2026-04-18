package com.letsCook.recipies_backend.dto;

import lombok.Data;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class RecipeDto {
    private Long id;
    private String title;
    private String image;
    private String summary;
    private Integer readyInMinutes;
    private Integer servings;
    private Integer healthScore;
    private Integer usedIngredientCount;
    private Integer missedIngredientCount;
    private boolean favourite;
}