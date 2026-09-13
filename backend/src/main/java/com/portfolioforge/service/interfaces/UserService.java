package com.portfolioforge.service.interfaces;

import com.portfolioforge.dto.request.UserRegistrationRequest;
import com.portfolioforge.dto.response.UserResponse;

public interface UserService {
    UserResponse registerUser(UserRegistrationRequest request);
    UserResponse getUserById(Long id);
    UserResponse getUserByEmail(String email);
    UserResponse updateUser(Long id, com.portfolioforge.dto.request.UserUpdateRequest request);
    void deleteUser(Long id);
}
