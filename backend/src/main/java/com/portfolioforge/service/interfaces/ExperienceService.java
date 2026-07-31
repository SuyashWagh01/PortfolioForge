package com.portfolioforge.service.interfaces;

import com.portfolioforge.dto.request.ExperienceRequest;
import com.portfolioforge.dto.response.ExperienceResponse;

import java.util.List;

public interface ExperienceService {
    ExperienceResponse addExperience(ExperienceRequest request);
    ExperienceResponse getExperienceById(Long id);
    List<ExperienceResponse> getExperiencesByPortfolioId(Long portfolioId);
    ExperienceResponse updateExperience(Long id, ExperienceRequest request);
    void deleteExperience(Long id);
}
