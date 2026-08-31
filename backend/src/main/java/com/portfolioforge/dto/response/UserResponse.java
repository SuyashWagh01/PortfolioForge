package com.portfolioforge.dto.response;

import java.time.LocalDateTime;
import com.portfolioforge.enums.Role;
import lombok.Data;

@Data
public class UserResponse {
    private Long id;
    private String username;
    private String email;
    private String firstName;
    private String lastName;
    private Role role;
    private boolean isPremium;
    private LocalDateTime createdAt;

    }
