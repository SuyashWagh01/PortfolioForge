package com.portfolioforge.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class SkillRequest {
    
    @NotBlank(message = "Skill name is required")
    private String name;
    
    private String category;
    private Integer proficiency;
    
    @NotNull(message = "Portfolio ID is required")
    private Long portfolioId;

    }
