package com.letsCook.recipies_backend.repository;

import com.letsCook.recipies_backend.entity.Favourite;
import com.letsCook.recipies_backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface FavouriteRepository extends JpaRepository<Favourite, Long> {
    
    @Query("SELECT f FROM Favourite f WHERE f.user.id = :userId AND f.recipe.id = :recipeId")
    Optional<Favourite> findByUserIdAndRecipeId(@Param("userId") Long userId, @Param("recipeId") Long recipeId);
    
    @Query("SELECT f FROM Favourite f JOIN FETCH f.recipe WHERE f.user.id = :userId")
    List<Favourite> findByUserIdWithRecipe(@Param("userId") Long userId);
    
    @Query("SELECT f.recipe.id FROM Favourite f WHERE f.user.id = :userId")
    List<Long> findRecipeIdsByUserId(@Param("userId") Long userId);
}