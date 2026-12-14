
package com.nurihub.backend.dto;

import java.math.BigDecimal;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public class CreateFoodRequest {

    @NotBlank @Size(max = 120) private String name;
    @NotBlank @Size(max = 80) private String category = "Other";
    @Size(max = 500) private String description;
    @Size(max = 80) private String originCountry;

    @NotNull @DecimalMin("0.0") private BigDecimal caloriesPer100g;
    @NotNull @DecimalMin("0.0") private BigDecimal proteinPer100g;
    @NotNull @DecimalMin("0.0") private BigDecimal carbsPer100g;
    @NotNull @DecimalMin("0.0") private BigDecimal fatPer100g;
    @DecimalMin("0.0") private BigDecimal fiberPer100g;
    @DecimalMin("0.0") private BigDecimal sugarPer100g;

    public CreateFoodRequest() {}

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getOriginCountry() { return originCountry; }
    public void setOriginCountry(String originCountry) { this.originCountry = originCountry; }

    public BigDecimal getCaloriesPer100g() {
        return caloriesPer100g;
    }

    public void setCaloriesPer100g(BigDecimal caloriesPer100g) {
        this.caloriesPer100g = caloriesPer100g;
    }

    public BigDecimal getProteinPer100g() {
        return proteinPer100g;
    }

    public void setProteinPer100g(BigDecimal proteinPer100g) {
        this.proteinPer100g = proteinPer100g;
    }

    public BigDecimal getCarbsPer100g() {
        return carbsPer100g;
    }

    public void setCarbsPer100g(BigDecimal carbsPer100g) {
        this.carbsPer100g = carbsPer100g;
    }

    public BigDecimal getFatPer100g() {
        return fatPer100g;
    }

    public void setFatPer100g(BigDecimal fatPer100g) {
        this.fatPer100g = fatPer100g;
    }

    public BigDecimal getFiberPer100g() { return fiberPer100g; }
    public void setFiberPer100g(BigDecimal fiberPer100g) { this.fiberPer100g = fiberPer100g; }
    public BigDecimal getSugarPer100g() { return sugarPer100g; }
    public void setSugarPer100g(BigDecimal sugarPer100g) { this.sugarPer100g = sugarPer100g; }
}
