package com.portfolioforge.controller;

import com.portfolioforge.dto.request.EducationRequest;
import com.portfolioforge.dto.response.EducationResponse;
import com.portfolioforge.service.interfaces.EducationService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/educations")
public class EducationController {

    private final EducationService educationService;

    public EducationController(EducationService educationService) {
        this.educationService = educationService;
    }

    @PostMapping("/portfolio/{portfolioId}")
    public ResponseEntity<EducationResponse> addEducation(
            @PathVariable Long portfolioId,
            @Valid @RequestBody EducationRequest request,
            Authentication authentication) {
        String username = authentication.getName();
        EducationResponse response = educationService.addEducation(portfolioId, request, username);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @GetMapping("/portfolio/{portfolioId}")
    public ResponseEntity<List<EducationResponse>> getEducationsByPortfolioId(@PathVariable Long portfolioId) {
        List<EducationResponse> responses = educationService.getEducationsByPortfolioId(portfolioId);
        return ResponseEntity.ok(responses);
    }

    @PutMapping("/{id}")
    public ResponseEntity<EducationResponse> updateEducation(
            @PathVariable Long id,
            @Valid @RequestBody EducationRequest request,
            Authentication authentication) {
        String username = authentication.getName();
        EducationResponse response = educationService.updateEducation(id, request, username);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEducation(@PathVariable Long id, Authentication authentication) {
        String username = authentication.getName();
        educationService.deleteEducation(id, username);
        return ResponseEntity.noContent().build();
    }
}
