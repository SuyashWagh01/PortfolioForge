package com.portfolioforge.dto.response;

import java.time.LocalDateTime;
import lombok.Data;

@Data
public class PortfolioResponse {
    private Long id;
    private String title;
    private String description;
    private String slug;
    private String theme;
    private Long userId;
    private LocalDateTime createdAt;

    }
