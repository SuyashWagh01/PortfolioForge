package com.portfolioforge.dto.response;

import lombok.Data;

@Data
public class ProjectResponse {
    private Long id;
    private String title;
    private String description;
    private String imageUrl;
    private String liveUrl;
    private String githubUrl;
    private Integer sortOrder;
    private Long portfolioId;

    }
