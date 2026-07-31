package com.portfolioforge.service.impl;

import com.portfolioforge.dto.request.ProjectRequest;
import com.portfolioforge.dto.response.ProjectResponse;
import com.portfolioforge.entity.Portfolio;
import com.portfolioforge.entity.Project;
import com.portfolioforge.exception.ResourceNotFoundException;
import com.portfolioforge.repository.PortfolioRepository;
import com.portfolioforge.repository.ProjectRepository;
import com.portfolioforge.service.interfaces.ProjectService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ProjectServiceImpl implements ProjectService {

    private final ProjectRepository projectRepository;
    private final PortfolioRepository portfolioRepository;

    public ProjectServiceImpl(ProjectRepository projectRepository, PortfolioRepository portfolioRepository) {
        this.projectRepository = projectRepository;
        this.portfolioRepository = portfolioRepository;
    }

    @Override
    public ProjectResponse addProject(ProjectRequest request) {
        Portfolio portfolio = portfolioRepository.findById(request.getPortfolioId())
                .orElseThrow(() -> new ResourceNotFoundException("Portfolio not found with id: " + request.getPortfolioId()));

        Project project = new Project();
        project.setTitle(request.getTitle());
        project.setDescription(request.getDescription());
        project.setImageUrl(request.getImageUrl());
        project.setLiveUrl(request.getLiveUrl());
        project.setGithubUrl(request.getGithubUrl());
        project.setSortOrder(request.getSortOrder());
        project.setPortfolio(portfolio);

        Project savedProject = projectRepository.save(project);
        return mapToResponse(savedProject);
    }

    @Override
    public ProjectResponse getProjectById(Long id) {
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found with id: " + id));
        return mapToResponse(project);
    }

    @Override
    public List<ProjectResponse> getProjectsByPortfolioId(Long portfolioId) {
        if (!portfolioRepository.existsById(portfolioId)) {
            throw new ResourceNotFoundException("Portfolio not found with id: " + portfolioId);
        }
        return projectRepository.findByPortfolioIdOrderBySortOrderAsc(portfolioId).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public ProjectResponse updateProject(Long id, ProjectRequest request) {
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found with id: " + id));

        // If portfolio id changes, verify it exists (optional, depends on business rule)
        if (!project.getPortfolio().getId().equals(request.getPortfolioId())) {
            Portfolio newPortfolio = portfolioRepository.findById(request.getPortfolioId())
                    .orElseThrow(() -> new ResourceNotFoundException("Portfolio not found with id: " + request.getPortfolioId()));
            project.setPortfolio(newPortfolio);
        }

        project.setTitle(request.getTitle());
        project.setDescription(request.getDescription());
        project.setImageUrl(request.getImageUrl());
        project.setLiveUrl(request.getLiveUrl());
        project.setGithubUrl(request.getGithubUrl());
        project.setSortOrder(request.getSortOrder());

        Project updatedProject = projectRepository.save(project);
        return mapToResponse(updatedProject);
    }

    @Override
    public void deleteProject(Long id) {
        if (!projectRepository.existsById(id)) {
            throw new ResourceNotFoundException("Project not found with id: " + id);
        }
        projectRepository.deleteById(id);
    }

    private ProjectResponse mapToResponse(Project project) {
        ProjectResponse response = new ProjectResponse();
        response.setId(project.getId());
        response.setTitle(project.getTitle());
        response.setDescription(project.getDescription());
        response.setImageUrl(project.getImageUrl());
        response.setLiveUrl(project.getLiveUrl());
        response.setGithubUrl(project.getGithubUrl());
        response.setSortOrder(project.getSortOrder());
        response.setPortfolioId(project.getPortfolio().getId());
        return response;
    }
}
