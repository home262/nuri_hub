package com.nurihub.backend.controller;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import java.time.Instant;
import java.util.Map;
import com.nurihub.backend.service.FoodNotFoundException;
@RestControllerAdvice
public class ApiExceptionHandler {
    @ExceptionHandler(FoodNotFoundException.class)
    ResponseEntity<?> missing(FoodNotFoundException ex, HttpServletRequest req) { return response(HttpStatus.NOT_FOUND, ex.getMessage(), req); }
    @ExceptionHandler(MethodArgumentNotValidException.class)
    ResponseEntity<?> invalid(MethodArgumentNotValidException ex, HttpServletRequest req) { return response(HttpStatus.BAD_REQUEST, "Please provide a food name and non-negative nutrition values.", req); }
    private ResponseEntity<?> response(HttpStatus status, String message, HttpServletRequest req) {
        return ResponseEntity.status(status).body(Map.of("timestamp", Instant.now().toString(), "status", status.value(), "error", status.getReasonPhrase(), "message", message, "path", req.getRequestURI()));
    }
}
