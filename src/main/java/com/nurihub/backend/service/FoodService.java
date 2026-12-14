
package com.nurihub.backend.service;

import com.nurihub.backend.entity.Food;
import com.nurihub.backend.repository.FoodRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FoodService {

    private final FoodRepository foodRepository;

    public FoodService(FoodRepository foodRepository) {
        this.foodRepository = foodRepository;
    }

    public List<Food> getAllFoods() {
        return foodRepository.findAll();
    }

    public List<Food> searchFoods(String search) {
        return search == null || search.isBlank() ? getAllFoods() : foodRepository.findByNameContainingIgnoreCase(search.trim());
    }

    public Food getById(Long id) {
        return foodRepository.findById(id)
                .orElseThrow(() -> new FoodNotFoundException(id));
    }

    public Food createFood(Food food) {
        return foodRepository.save(food);
    }

    public void deleteFood(Long id) {
        getById(id);
        foodRepository.deleteById(id);
    }

    public Food updateFood(Long id, Food values) {
        Food food = getById(id);
        food.update(values.getName(), values.getCategory(), values.getDescription(), values.getCaloriesPer100g(),
                values.getProteinPer100g(), values.getCarbsPer100g(), values.getFatPer100g(),
                values.getFiberPer100g(), values.getSugarPer100g(), values.getOriginCountry());
        return foodRepository.save(food);
    }
}
