package com.portfolioforge.service.interfaces;

import com.portfolioforge.dto.request.EducationRequest;
import com.portfolioforge.dto.response.EducationResponse;

import java.util.List;

public interface EducationService {
    EducationResponse addEducation(Long portfolioId, EducationRequest request, String username);
    List<EducationResponse> getEducationsByPortfolioId(Long portfolioId);
    EducationResponse updateEducation(Long educationId, EducationRequest request, String username);
    void deleteEducation(Long educationId, String username);
}
