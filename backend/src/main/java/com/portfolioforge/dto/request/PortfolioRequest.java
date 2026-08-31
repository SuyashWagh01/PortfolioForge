package com.portfolioforge.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class PortfolioRequest {
    
    @NotBlank(message = "Title is required")
    private String title;
    
    private String description;
    
    @NotBlank(message = "Slug is required")
    private String slug;
    
    private String theme;
    
    private String githubUrl;
    private String leetcodeUrl;
    private String linkedinUrl;

    }
