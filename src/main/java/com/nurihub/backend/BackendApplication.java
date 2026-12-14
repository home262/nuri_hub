package com.nurihub.backend;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class BackendApplication {

    public static void main(String[] args) {
        createDatabaseDirectory();
        SpringApplication.run(BackendApplication.class, args);
    }

    private static void createDatabaseDirectory() {
        Path databasePath = Path.of(System.getenv().getOrDefault("NURIHUB_DB_PATH", "./data/nurihub.db"));
        Path directory = databasePath.toAbsolutePath().getParent();
        if (directory == null) {
            return;
        }
        try {
            Files.createDirectories(directory);
        } catch (IOException exception) {
            throw new IllegalStateException("Could not create the local database directory: " + directory, exception);
        }
    }
}
