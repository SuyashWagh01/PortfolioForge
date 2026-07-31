package com.portfolioforge.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;
import lombok.Data;

@Data
public class ExperienceRequest {
    
    @NotBlank(message = "Company is required")
    private String company;
    
    @NotBlank(message = "Position is required")
    private String position;
    
    @NotNull(message = "Start date is required")
    private LocalDate startDate;
    
    private LocalDate endDate;
    private Boolean isCurrent;
    private String description;
    
    @NotNull(message = "Portfolio ID is required")
    private Long portfolioId;

    }
