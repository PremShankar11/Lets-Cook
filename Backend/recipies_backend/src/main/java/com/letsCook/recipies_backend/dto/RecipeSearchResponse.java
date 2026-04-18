package com.letsCook.recipies_backend.dto;

import lombok.Data;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class RecipeSearchResponse {
    private List<RecipeDto> results;
    private int totalResults;
    private int currentPage;
}