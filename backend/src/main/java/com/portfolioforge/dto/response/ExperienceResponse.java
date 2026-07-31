package com.portfolioforge.dto.response;

import java.time.LocalDate;
import lombok.Data;

@Data
public class ExperienceResponse {
    private Long id;
    private String company;
    private String position;
    private LocalDate startDate;
    private LocalDate endDate;
    private Boolean isCurrent;
    private String description;
    private Long portfolioId;

    }
