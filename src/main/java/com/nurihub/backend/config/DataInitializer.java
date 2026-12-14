package com.nurihub.backend.config;

import com.nurihub.backend.entity.Food;
import com.nurihub.backend.repository.FoodRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Set;

@Configuration
public class DataInitializer {
    @Bean CommandLineRunner seedFoods(FoodRepository foods) {
        return args -> {
            List<Food> existing = foods.findAll();
            boolean changed = false;
            Set<String> existingNames = new HashSet<>();
            for (Food food : existing) {
                existingNames.add(food.getName().trim().toLowerCase(Locale.ROOT));
                if (food.getCategory() == null || food.getCategory().isBlank()) {
                    food.setCategory(categoryFor(food.getName()));
                    changed = true;
                }
                if (food.getFiberPer100g() == null) {
                    food.setFiberPer100g(BigDecimal.ZERO);
                    changed = true;
                }
                if (food.getSugarPer100g() == null) {
                    food.setSugarPer100g(BigDecimal.ZERO);
                    changed = true;
                }
            }
            if (changed) foods.saveAll(existing);
            Object[][] rows = {
                {"Apple","Fruit","Crisp, sweet fruit with fiber.",52,0.3,13.8,0.2,2.4,10.4},
                {"Banana","Fruit","Soft, energy-rich fruit with potassium.",89,1.1,22.8,0.3,2.6,12.2},
                {"Orange","Fruit","Juicy citrus fruit and a source of vitamin C.",47,0.9,11.8,0.1,2.4,9.4},
                {"White rice, cooked","Grains","A versatile cooked grain.",130,2.7,28.2,0.3,0.4,0.1},
                {"Oats","Grains","Whole-grain oats, a source of soluble fiber.",389,16.9,66.3,6.9,10.6,0.99},
                {"Chicken breast","Protein","Lean poultry, cooked without added oil.",165,31,0,3.6,0,0},
                {"Eggs","Protein","Whole egg, cooked.",155,13,1.1,11,0,1.1},
                {"Whole milk","Dairy","Whole cow's milk.",61,3.2,4.8,3.3,0,5.1},
                {"Plain yogurt","Dairy","Unsweetened plain yogurt.",59,10,3.6,0.4,0,3.2},
                {"Lentils, cooked","Legumes","Cooked lentils with plant protein and fiber.",116,9,20.1,0.4,7.9,1.8},
                {"Potato","Vegetables","Everyday starchy vegetable.",77,2,17.5,0.1,2.2,0.8},
                {"Whole wheat bread","Grains","Whole-wheat bread.",247,13,41,4.2,7,4.4},
                {"Salmon","Protein","Oily fish, cooked.",208,20.4,0,13.4,0,0},
                {"Almonds","Nuts and seeds","Crunchy tree nuts with unsaturated fats.",579,21.2,21.6,49.9,12.5,4.4},
                {"Tomato","Vegetables","Fresh tomato.",18,0.9,3.9,0.2,1.2,2.6},
                {"Black beans, cooked","Legumes","Cooked black beans; nutrition varies by preparation.",132,8.9,23.7,0.5,8.7,0.3},
                {"Chickpeas, cooked","Legumes","Cooked chickpeas, drained.",164,8.9,27.4,2.6,7.6,4.8},
                {"Broccoli","Vegetables","Raw broccoli florets.",34,2.8,6.6,0.4,2.6,1.7},
                {"Spinach","Vegetables","Raw spinach leaves.",23,2.9,3.6,0.4,2.2,0.4},
                {"Carrot","Vegetables","Raw carrot.",41,0.9,9.6,0.2,2.8,4.7},
                {"Avocado","Fruit","Raw avocado flesh.",160,2.0,8.5,14.7,6.7,0.7},
                {"Sweet potato, baked","Vegetables","Baked sweet potato without added oil.",90,2.0,20.7,0.2,3.3,6.5},
                {"Quinoa, cooked","Grains","Cooked quinoa.",120,4.4,21.3,1.9,2.8,0.9},
                {"Tofu, firm","Protein","Firm tofu, plain.",144,17.3,2.8,8.7,2.3,0.6},
                {"Cottage cheese, 2%","Dairy","Low-fat cottage cheese.",81,10.5,4.8,2.3,0,4.1},
                {"Tuna, canned in water","Protein","Canned light tuna in water, drained.",116,25.5,0,0.8,0,0},
                {"Blueberries","Fruit","Raw blueberries.",57,0.7,14.5,0.3,2.4,10.0},
                {"Brown rice, cooked","Grains","Cooked brown rice.",123,2.7,25.6,1.0,1.6,0.2},
                {"Cucumber","Vegetables","Raw cucumber with peel.",15,0.7,3.6,0.1,0.5,1.7},
                {"Olive oil","Fats and oils","Olive oil; use in small measured amounts.",884,0,0,100,0,0}
            };
            List<Food> missing = new ArrayList<>();
            for (Object[] row : rows) {
                String name = ((String) row[0]).trim();
                if (existingNames.add(name.toLowerCase(Locale.ROOT))) {
                    missing.add(new Food(name, (String) row[1], (String) row[2], bd(row[3]), bd(row[4]),
                            bd(row[5]), bd(row[6]), bd(row[7]), bd(row[8]), null));
                }
            }
            if (!missing.isEmpty()) foods.saveAll(missing);
        };
    }

    private static String categoryFor(String name) {
        return switch (name) {
            case "Apple", "Banana", "Orange" -> "Fruit";
            case "White rice, cooked", "Oats", "Whole wheat bread", "Quinoa, cooked", "Brown rice, cooked" -> "Grains";
            case "Chicken breast", "Eggs", "Salmon" -> "Protein";
            case "Whole milk", "Plain yogurt" -> "Dairy";
            case "Lentils, cooked", "Black beans, cooked", "Chickpeas, cooked" -> "Legumes";
            case "Almonds" -> "Nuts and seeds";
            case "Potato", "Tomato", "Broccoli", "Spinach", "Carrot", "Sweet potato, baked", "Cucumber" -> "Vegetables";
            case "Avocado", "Blueberries" -> "Fruit";
            case "Cottage cheese, 2%" -> "Dairy";
            case "Tofu, firm", "Tuna, canned in water" -> "Protein";
            case "Olive oil" -> "Fats and oils";
            default -> "Other";
        };
    }

    private static BigDecimal bd(Object value) { return BigDecimal.valueOf(((Number)value).doubleValue()); }
}
