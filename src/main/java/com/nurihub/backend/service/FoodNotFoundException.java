package com.nurihub.backend.service;

public class FoodNotFoundException extends RuntimeException {
    public FoodNotFoundException(Long id) {
        super("Food with ID " + id + " was not found");
    }
}
