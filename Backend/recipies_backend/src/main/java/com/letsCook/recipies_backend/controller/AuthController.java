package com.letsCook.recipies_backend.controller;

import com.letsCook.recipies_backend.entity.User;
import com.letsCook.recipies_backend.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:4200")
public class AuthController {
    
    @Autowired
    private UserService userService;
    
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Map<String, String> request) {
        System.out.println("=== REGISTRATION REQUEST ===");
        try {
            String username = request.get("username");
            String password = request.get("password");
            String email = request.get("email");
            System.out.println("Registration data - Username: " + username + ", Email: " + email);
            
            User user = userService.registerUser(username, password, email);
            System.out.println("Registration successful for: " + user.getUsername());
            return ResponseEntity.ok(Map.of("message", "User registered successfully", "username", user.getUsername()));
        } catch (RuntimeException e) {
            System.out.println("Registration failed: " + e.getMessage());
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> request) {
        System.out.println("=== LOGIN REQUEST RECEIVED ===");
        String username = request.get("username");
        String password = request.get("password");
        System.out.println("Username: " + username);
        System.out.println("Password: " + password);
        
        try {
            boolean authResult = userService.authenticateUser(username, password);
            System.out.println("Authentication result: " + authResult);
            
            if (authResult) {
                User user = userService.getUserByUsername(username);
                System.out.println("User found: " + user.getUsername() + ", ID: " + user.getId());
                return ResponseEntity.ok(Map.of(
                    "message", "Login successful", 
                    "username", username,
                    "userId", user.getId()
                ));
            } else {
                System.out.println("Authentication failed for user: " + username);
                return ResponseEntity.badRequest().body(Map.of("error", "Invalid credentials"));
            }
        } catch (Exception e) {
            System.out.println("Login error: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.badRequest().body(Map.of("error", "Login failed: " + e.getMessage()));
        }
    }
    
    @PostMapping("/create-test-user")
    public ResponseEntity<?> createTestUser() {
        System.out.println("=== CREATING TEST USER ===");
        try {
            User user = userService.registerUser("testuser", "password123", "test@example.com");
            System.out.println("Test user created successfully: " + user.getUsername());
            return ResponseEntity.ok(Map.of("message", "Test user created", "username", user.getUsername()));
        } catch (RuntimeException e) {
            System.out.println("Test user creation failed: " + e.getMessage());
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    @PostMapping("/create-prem-user")
    public ResponseEntity<?> createPremUser() {
        System.out.println("=== CREATING PREM USER ===");
        try {
            User user = userService.registerUser("prem", "123", "prem@example.com");
            System.out.println("Prem user created successfully: " + user.getUsername());
            return ResponseEntity.ok(Map.of("message", "Prem user created", "username", user.getUsername(), "userId", user.getId()));
        } catch (RuntimeException e) {
            System.out.println("Prem user creation failed: " + e.getMessage());
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}