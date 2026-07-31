package com.portfolioforge.controller;

import com.portfolioforge.dto.request.SkillRequest;
import com.portfolioforge.dto.response.SkillResponse;
import com.portfolioforge.service.interfaces.SkillService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/skills")
public class SkillController {

    private final SkillService skillService;

    public SkillController(SkillService skillService) {
        this.skillService = skillService;
    }

    @PostMapping
    public ResponseEntity<SkillResponse> addSkill(@Valid @RequestBody SkillRequest request) {
        SkillResponse createdSkill = skillService.addSkill(request);
        return new ResponseEntity<>(createdSkill, HttpStatus.CREATED);
    }

    @GetMapping("/{id}")
    public ResponseEntity<SkillResponse> getSkillById(@PathVariable Long id) {
        SkillResponse skill = skillService.getSkillById(id);
        return ResponseEntity.ok(skill);
    }

    @GetMapping("/portfolio/{portfolioId}")
    public ResponseEntity<List<SkillResponse>> getSkillsByPortfolioId(@PathVariable Long portfolioId) {
        List<SkillResponse> skills = skillService.getSkillsByPortfolioId(portfolioId);
        return ResponseEntity.ok(skills);
    }

    @PutMapping("/{id}")
    public ResponseEntity<SkillResponse> updateSkill(
            @PathVariable Long id,
            @Valid @RequestBody SkillRequest request) {
        SkillResponse updatedSkill = skillService.updateSkill(id, request);
        return ResponseEntity.ok(updatedSkill);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSkill(@PathVariable Long id) {
        skillService.deleteSkill(id);
        return ResponseEntity.noContent().build();
    }
}
