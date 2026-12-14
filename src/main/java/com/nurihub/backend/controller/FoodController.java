
package com.nurihub.backend.controller;

import com.nurihub.backend.dto.CreateFoodRequest;
import com.nurihub.backend.entity.Food;
import com.nurihub.backend.service.FoodService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;

import java.util.List;

@RestController
@RequestMapping("/api/foods")
public class FoodController {

    private final FoodService foodService;

    public FoodController(FoodService foodService) {
        this.foodService = foodService;
    }

    @PostMapping
    public ResponseEntity<Food> createFood(
            @Valid @RequestBody CreateFoodRequest request) {

        Food food = new Food(
                request.getName(),
                request.getCategory(),
                request.getDescription(),
                request.getCaloriesPer100g(),
                request.getProteinPer100g(),
                request.getCarbsPer100g(),
                request.getFatPer100g(),
                request.getFiberPer100g(),
                request.getSugarPer100g(),
                request.getOriginCountry()
        );

        Food savedFood = foodService.createFood(food);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(savedFood);
    }

    @GetMapping
    public List<Food> getAllFoods(@RequestParam(required = false) String search) {
        return foodService.searchFoods(search);
    }

    @GetMapping("/{id}")
    public Food getFoodById(@PathVariable Long id) {
        return foodService.getById(id);
    }

    @PutMapping("/{id}")
    public Food updateFood(@PathVariable Long id, @Valid @RequestBody CreateFoodRequest request) {
        return foodService.updateFood(id, new Food(request.getName(), request.getCategory(), request.getDescription(),
                request.getCaloriesPer100g(), request.getProteinPer100g(), request.getCarbsPer100g(),
                request.getFatPer100g(), request.getFiberPer100g(), request.getSugarPer100g(), request.getOriginCountry()));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteFood(
            @PathVariable Long id) {

        foodService.deleteFood(id);

        return ResponseEntity.noContent().build();
    }
}
