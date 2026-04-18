package com.letsCook.recipies_backend.service;

import com.fasterxml.jackson.databind.JsonNode;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;

@Service
public class SpoonacularService {
    
    private final WebClient webClient;
    
    @Value("${spoonacular.api.key:17b1adcae03a49dcb55d9d249f13f7c0}")
    private String apiKey;
    
    public SpoonacularService(WebClient.Builder webClientBuilder) {
        this.webClient = webClientBuilder
            .baseUrl("https://api.spoonacular.com/recipes")
            .build();
    }
    
    public Mono<JsonNode> searchByIngredients(String ingredients, int number, int ranking) {
        return webClient.get()
            .uri(uriBuilder -> uriBuilder
                .path("/findByIngredients")
                .queryParam("ingredients", ingredients)
                .queryParam("number", number)
                .queryParam("ranking", ranking)
                .queryParam("ignorePantry", true)
                .queryParam("apiKey", apiKey)
                .build())
            .retrieve()
            .bodyToMono(JsonNode.class);
    }
    
    public Mono<JsonNode> searchByName(String query, int number, int offset) {
        return webClient.get()
            .uri(uriBuilder -> uriBuilder
                .path("/complexSearch")
                .queryParam("query", query)
                .queryParam("number", number)
                .queryParam("offset", offset)
                .queryParam("addRecipeInformation", true)
                .queryParam("fillIngredients", false)
                .queryParam("apiKey", apiKey)
                .build())
            .retrieve()
            .bodyToMono(JsonNode.class);
    }
    
    public Mono<JsonNode> getRecipeDetails(Long id) {
        return webClient.get()
            .uri(uriBuilder -> uriBuilder
                .path("/{id}/information")
                .queryParam("includeNutrition", false)
                .queryParam("apiKey", apiKey)
                .build(id))
            .retrieve()
            .bodyToMono(JsonNode.class);
    }
}