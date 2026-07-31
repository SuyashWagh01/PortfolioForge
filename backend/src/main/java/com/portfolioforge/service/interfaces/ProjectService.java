package com.portfolioforge.service.interfaces;

import com.portfolioforge.dto.request.ProjectRequest;
import com.portfolioforge.dto.response.ProjectResponse;

import java.util.List;

public interface ProjectService {
    ProjectResponse addProject(ProjectRequest request);
    ProjectResponse getProjectById(Long id);
    List<ProjectResponse> getProjectsByPortfolioId(Long portfolioId);
    ProjectResponse updateProject(Long id, ProjectRequest request);
    void deleteProject(Long id);
}
