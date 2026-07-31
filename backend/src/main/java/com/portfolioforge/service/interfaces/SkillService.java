package com.portfolioforge.service.interfaces;

import com.portfolioforge.dto.request.SkillRequest;
import com.portfolioforge.dto.response.SkillResponse;

import java.util.List;

public interface SkillService {
    SkillResponse addSkill(SkillRequest request);
    SkillResponse getSkillById(Long id);
    List<SkillResponse> getSkillsByPortfolioId(Long portfolioId);
    SkillResponse updateSkill(Long id, SkillRequest request);
    void deleteSkill(Long id);
}
