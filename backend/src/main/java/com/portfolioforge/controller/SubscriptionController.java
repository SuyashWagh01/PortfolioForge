package com.portfolioforge.controller;

import com.portfolioforge.dto.request.PaymentVerificationRequest;
import com.portfolioforge.dto.response.OrderResponse;
import com.portfolioforge.entity.User;
import com.portfolioforge.repository.UserRepository;
import com.portfolioforge.service.SubscriptionService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
import java.util.HashMap;

@RestController
@RequestMapping("/api/subscription")
public class SubscriptionController {

    private final SubscriptionService subscriptionService;
    private final UserRepository userRepository;

    public SubscriptionController(SubscriptionService subscriptionService, UserRepository userRepository) {
        this.subscriptionService = subscriptionService;
        this.userRepository = userRepository;
    }

    @PostMapping("/create-order")
    public ResponseEntity<Map<String, Object>> createOrder(Authentication authentication) {
        Map<String, Object> response = new HashMap<>();
        try {
            User user = userRepository.findByEmail(authentication.getName())
                    .orElseThrow(() -> new UsernameNotFoundException("User not found"));
            if (user.isPremium()) {
                response.put("success", false);
                response.put("message", "User is already a premium member");
                return ResponseEntity.badRequest().body(response);
            }
            
            OrderResponse order = subscriptionService.createOrder(user);
            response.put("success", true);
            response.put("message", "Order created successfully");
            response.put("data", order);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Error creating order: " + e.getMessage());
            return ResponseEntity.internalServerError().body(response);
        }
    }

    @PostMapping("/verify")
    public ResponseEntity<Map<String, Object>> verifyPayment(@Valid @RequestBody PaymentVerificationRequest request, Authentication authentication) {
        Map<String, Object> response = new HashMap<>();
        try {
            User user = userRepository.findByEmail(authentication.getName())
                    .orElseThrow(() -> new UsernameNotFoundException("User not found"));
            subscriptionService.verifyPaymentAndUpgradeUser(user, request);
            response.put("success", true);
            response.put("message", "Payment successful. Welcome to Premium!");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Payment verification failed: " + e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }

    // DEV MODE BYPASS: Allows testing the premium UI without Razorpay KYC restrictions
    @PostMapping("/mock-upgrade")
    public ResponseEntity<Map<String, Object>> mockUpgrade(Authentication authentication) {
        Map<String, Object> response = new HashMap<>();
        try {
            User user = userRepository.findByEmail(authentication.getName())
                    .orElseThrow(() -> new UsernameNotFoundException("User not found"));
            user.setPremium(true);
            userRepository.save(user);
            response.put("success", true);
            response.put("message", "Mock Upgrade Successful!");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Mock upgrade failed: " + e.getMessage());
            return ResponseEntity.internalServerError().body(response);
        }
    }
}
