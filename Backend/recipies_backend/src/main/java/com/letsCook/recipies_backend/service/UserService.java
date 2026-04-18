package com.letsCook.recipies_backend.service;

import com.letsCook.recipies_backend.entity.User;
import com.letsCook.recipies_backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UserService {
    
    @Autowired
    private UserRepository userRepository;
    
    public User registerUser(String username, String password, String email) {
        System.out.println("=== USER REGISTRATION ===");
        System.out.println("Username: " + username);
        System.out.println("Password: " + password);
        System.out.println("Email: " + email);
        
        if (userRepository.existsByUsername(username)) {
            System.out.println("Username already exists: " + username);
            throw new RuntimeException("Username already exists");
        }
        if (userRepository.existsByEmail(email)) {
            System.out.println("Email already exists: " + email);
            throw new RuntimeException("Email already exists");
        }
        
        User user = new User();
        user.setUsername(username);
        user.setPassword(password);
        user.setEmail(email);
        
        User savedUser = userRepository.save(user);
        System.out.println("User saved with ID: " + savedUser.getId());
        return savedUser;
    }
    
public boolean authenticateUser(String username, String password) {
        System.out.println("=== AUTHENTICATION ATTEMPT ===");
        System.out.println("Looking for username: " + username);
        
        return userRepository.findByUsername(username)
                .map(user -> {
                    System.out.println("User found in database: " + user.getUsername());
                    System.out.println("Stored password: [" + user.getPassword() + "]");
                    System.out.println("Provided password: [" + password + "]");
                    boolean matches = user.getPassword().equals(password);
                    System.out.println("Password match: " + matches);
                    return matches;
                })
                .orElseGet(() -> {
                    System.out.println("User not found in database: " + username);
                    return false;
                });
    }
    
    public User getUserByUsername(String username) {
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }
}