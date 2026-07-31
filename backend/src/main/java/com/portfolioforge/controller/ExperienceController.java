package com.portfolioforge.controller;

import com.portfolioforge.dto.request.ExperienceRequest;
import com.portfolioforge.dto.response.ExperienceResponse;
import com.portfolioforge.service.interfaces.ExperienceService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/experiences")
public class ExperienceController {

    private final ExperienceService experienceService;

    public ExperienceController(ExperienceService experienceService) {
        this.experienceService = experienceService;
    }

    @PostMapping
    public ResponseEntity<ExperienceResponse> addExperience(@Valid @RequestBody ExperienceRequest request) {
        ExperienceResponse createdExperience = experienceService.addExperience(request);
        return new ResponseEntity<>(createdExperience, HttpStatus.CREATED);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ExperienceResponse> getExperienceById(@PathVariable Long id) {
        ExperienceResponse experience = experienceService.getExperienceById(id);
        return ResponseEntity.ok(experience);
    }

    @GetMapping("/portfolio/{portfolioId}")
    public ResponseEntity<List<ExperienceResponse>> getExperiencesByPortfolioId(@PathVariable Long portfolioId) {
        List<ExperienceResponse> experiences = experienceService.getExperiencesByPortfolioId(portfolioId);
        return ResponseEntity.ok(experiences);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ExperienceResponse> updateExperience(
            @PathVariable Long id,
            @Valid @RequestBody ExperienceRequest request) {
        ExperienceResponse updatedExperience = experienceService.updateExperience(id, request);
        return ResponseEntity.ok(updatedExperience);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteExperience(@PathVariable Long id) {
        experienceService.deleteExperience(id);
        return ResponseEntity.noContent().build();
    }
}
