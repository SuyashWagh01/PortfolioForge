package com.portfolioforge.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class ProjectRequest {
    
    @NotBlank(message = "Title is required")
    private String title;
    
    private String description;
    private String imageUrl;
    private String liveUrl;
    private String githubUrl;
    
    @NotNull(message = "Sort order is required")
    private Integer sortOrder;
    
    @NotNull(message = "Portfolio ID is required")
    private Long portfolioId;

    }
