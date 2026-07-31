package com.portfolioforge.dto.request;

import jakarta.validation.constraints.NotBlank;

public class PortfolioRequest {
    
    @NotBlank(message = "Title is required")
    private String title;
    
    private String description;
    
    @NotBlank(message = "Slug is required")
    private String slug;
    
    private String theme;

    // Getters and Setters
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getSlug() { return slug; }
    public void setSlug(String slug) { this.slug = slug; }

    public String getTheme() { return theme; }
    public void setTheme(String theme) { this.theme = theme; }
}
