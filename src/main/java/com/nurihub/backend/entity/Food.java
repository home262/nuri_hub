
package com.nurihub.backend.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "foods")
public class Food {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false, columnDefinition = "varchar(80) default 'Other'")
    private String category;

    @Column(length = 500)
    private String description;

    private BigDecimal caloriesPer100g;
    private BigDecimal proteinPer100g;
    private BigDecimal carbsPer100g;
    private BigDecimal fatPer100g;
    private BigDecimal fiberPer100g;
    private BigDecimal sugarPer100g;
    private String originCountry;

    protected Food() {}

    public Food(
            String name,
            BigDecimal caloriesPer100g,
            BigDecimal proteinPer100g,
            BigDecimal carbsPer100g,
            BigDecimal fatPer100g) {
        this(name, "Other", null, caloriesPer100g, proteinPer100g, carbsPer100g, fatPer100g,
                BigDecimal.ZERO, BigDecimal.ZERO, null);
    }

    public Food(String name, BigDecimal calories, BigDecimal protein, BigDecimal carbs, BigDecimal fat, BigDecimal sugar) {
        this(name, "Other", null, calories, protein, carbs, fat, BigDecimal.ZERO, sugar, null);
    }

    public Food(String name, String category, String description, BigDecimal calories, BigDecimal protein,
                BigDecimal carbs, BigDecimal fat, BigDecimal fiber, BigDecimal sugar, String originCountry) {
        this.name = name;
        this.category = category;
        this.description = description;
        this.caloriesPer100g = calories;
        this.proteinPer100g = protein;
        this.carbsPer100g = carbs;
        this.fatPer100g = fat;
        this.fiberPer100g = fiber == null ? BigDecimal.ZERO : fiber;
        this.sugarPer100g = sugar == null ? BigDecimal.ZERO : sugar;
        this.originCountry = originCountry;
    }

    public void update(String name, BigDecimal calories, BigDecimal protein, BigDecimal carbs, BigDecimal fat, BigDecimal sugar) {
        update(name, "Other", null, calories, protein, carbs, fat, BigDecimal.ZERO, sugar, null);
    }

    public void update(String name, String category, String description, BigDecimal calories, BigDecimal protein,
                       BigDecimal carbs, BigDecimal fat, BigDecimal fiber, BigDecimal sugar, String originCountry) {
        this.name = name;
        this.category = category;
        this.description = description;
        this.caloriesPer100g = calories;
        this.proteinPer100g = protein;
        this.carbsPer100g = carbs;
        this.fatPer100g = fat;
        this.fiberPer100g = fiber == null ? BigDecimal.ZERO : fiber;
        this.sugarPer100g = sugar == null ? BigDecimal.ZERO : sugar;
        this.originCountry = originCountry;
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public BigDecimal getCaloriesPer100g() {
        return caloriesPer100g;
    }

    public BigDecimal getProteinPer100g() {
        return proteinPer100g;
    }

    public BigDecimal getCarbsPer100g() {
        return carbsPer100g;
    }

    public BigDecimal getFatPer100g() {
        return fatPer100g;
    }

    public String getCategory() { return category; }
    public String getDescription() { return description; }
    public BigDecimal getFiberPer100g() { return fiberPer100g; }
    public BigDecimal getSugarPer100g() { return sugarPer100g; }
    public String getOriginCountry() { return originCountry; }

    public void setCategory(String category) { this.category = category; }
    public void setFiberPer100g(BigDecimal fiberPer100g) { this.fiberPer100g = fiberPer100g; }
    public void setSugarPer100g(BigDecimal sugarPer100g) { this.sugarPer100g = sugarPer100g; }
}
