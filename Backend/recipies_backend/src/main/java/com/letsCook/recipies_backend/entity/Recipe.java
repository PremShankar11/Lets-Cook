package com.letsCook.recipies_backend.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "recipes")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Recipe {
    @Id
    private Long id; // Using Spoonacular recipe ID
    
    @Column(nullable = false)
    private String title;
    
    @Column(columnDefinition = "TEXT")
    private String image;
    
    @Column(columnDefinition = "TEXT")
    private String summary;
    
    private Integer readyInMinutes;
    private Integer servings;
    private Integer healthScore;
    private Integer usedIngredientCount;
    private Integer missedIngredientCount;
}