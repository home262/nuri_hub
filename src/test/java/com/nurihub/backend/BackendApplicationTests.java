package com.nurihub.backend;

import com.nurihub.backend.repository.FoodRepository;
import com.nurihub.backend.entity.Food;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.BeforeEach;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.test.context.TestPropertySource;
import java.math.BigDecimal;

import static org.hamcrest.Matchers.containsString;
import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@AutoConfigureMockMvc
@SpringBootTest
@TestPropertySource(properties = {
        "spring.datasource.url=jdbc:sqlite:./target/test-nurihub.db",
        "spring.jpa.show-sql=false"
})
class BackendApplicationTests {

    @Autowired private MockMvc mvc;
    @Autowired private FoodRepository foods;
    @Autowired private CommandLineRunner seedFoods;

    @BeforeEach
    void clearFoods() {
        foods.deleteAll();
    }

    @Test
    void contextStartsAndListsFoods() throws Exception {
        mvc.perform(get("/api/foods"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(0)));
    }

    @Test
    void createsSearchesAndGetsFood() throws Exception {
        MvcResult created = mvc.perform(post("/api/foods")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(validFood("Banana")))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.name").value("Banana"))
                .andExpect(jsonPath("$.category").value("Fruit"))
                .andReturn();

        String id = com.jayway.jsonpath.JsonPath.read(created.getResponse().getContentAsString(), "$.id").toString();
        mvc.perform(get("/api/foods?search=ban"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].name").value("Banana"));
        mvc.perform(get("/api/foods/{id}", id))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.caloriesPer100g").value(89));
        mvc.perform(get("/api/foods/999999"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.message", containsString("was not found")));
    }

    @Test
    void rejectsBlankNameAndNegativeNutrition() throws Exception {
        mvc.perform(post("/api/foods")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(validFood(" ")))
                .andExpect(status().isBadRequest());
        mvc.perform(post("/api/foods")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(validFoodWithCalories("Banana", -1)))
                .andExpect(status().isBadRequest());
    }

    @Test
    void updatesAndDeletesFoodAndReportsMissingDelete() throws Exception {
        MvcResult created = mvc.perform(post("/api/foods")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(validFood("Apple")))
                .andExpect(status().isCreated())
                .andReturn();
        String id = com.jayway.jsonpath.JsonPath.read(created.getResponse().getContentAsString(), "$.id").toString();

        mvc.perform(put("/api/foods/{id}", id)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(validFood("Green apple")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Green apple"));
        mvc.perform(delete("/api/foods/{id}", id))
                .andExpect(status().isNoContent());
        mvc.perform(get("/api/foods/{id}", id))
                .andExpect(status().isNotFound());
        mvc.perform(delete("/api/foods/999999"))
                .andExpect(status().isNotFound());
    }

    @Test
    void addsNewSeedFoodsWithoutOverwritingExistingRecords() throws Exception {
        Food edited = new Food("Apple", "Fruit", "Edited by a local user", BigDecimal.valueOf(999),
                BigDecimal.ONE, BigDecimal.TEN, BigDecimal.ONE, BigDecimal.ONE, BigDecimal.ONE, null);
        foods.save(edited);

        seedFoods.run();
        seedFoods.run();

        mvc.perform(get("/api/foods"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(30)));
        mvc.perform(get("/api/foods?search=Apple"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].caloriesPer100g").value(999))
                .andExpect(jsonPath("$[0].description").value("Edited by a local user"));
        mvc.perform(get("/api/foods?search=tofu"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].caloriesPer100g").value(144));
    }

    private String validFood(String name) {
        return validFoodWithCalories(name, 89);
    }

    private String validFoodWithCalories(String name, int calories) {
        return """
                {"name":"%s","category":"Fruit","description":"Sample fruit","caloriesPer100g":%d,
                 "proteinPer100g":1.1,"carbsPer100g":22.8,"fatPer100g":0.3,"fiberPer100g":2.6,"sugarPer100g":12.2}
                """.formatted(name, calories);
    }
}
