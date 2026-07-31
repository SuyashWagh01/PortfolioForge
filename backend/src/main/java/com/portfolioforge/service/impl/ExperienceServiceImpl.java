package com.portfolioforge.service.impl;

import com.portfolioforge.dto.request.ExperienceRequest;
import com.portfolioforge.dto.response.ExperienceResponse;
import com.portfolioforge.entity.Experience;
import com.portfolioforge.entity.Portfolio;
import com.portfolioforge.exception.ResourceNotFoundException;
import com.portfolioforge.repository.ExperienceRepository;
import com.portfolioforge.repository.PortfolioRepository;
import com.portfolioforge.service.interfaces.ExperienceService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ExperienceServiceImpl implements ExperienceService {

    private final ExperienceRepository experienceRepository;
    private final PortfolioRepository portfolioRepository;

    public ExperienceServiceImpl(ExperienceRepository experienceRepository, PortfolioRepository portfolioRepository) {
        this.experienceRepository = experienceRepository;
        this.portfolioRepository = portfolioRepository;
    }

    @Override
    public ExperienceResponse addExperience(ExperienceRequest request) {
        Portfolio portfolio = portfolioRepository.findById(request.getPortfolioId())
                .orElseThrow(() -> new ResourceNotFoundException("Portfolio not found with id: " + request.getPortfolioId()));

        Experience experience = new Experience();
        experience.setCompany(request.getCompany());
        experience.setPosition(request.getPosition());
        experience.setStartDate(request.getStartDate());
        experience.setEndDate(request.getEndDate());
        experience.setIsCurrent(request.getIsCurrent());
        experience.setDescription(request.getDescription());
        experience.setPortfolio(portfolio);

        Experience savedExperience = experienceRepository.save(experience);
        return mapToResponse(savedExperience);
    }

    @Override
    public ExperienceResponse getExperienceById(Long id) {
        Experience experience = experienceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Experience not found with id: " + id));
        return mapToResponse(experience);
    }

    @Override
    public List<ExperienceResponse> getExperiencesByPortfolioId(Long portfolioId) {
        if (!portfolioRepository.existsById(portfolioId)) {
            throw new ResourceNotFoundException("Portfolio not found with id: " + portfolioId);
        }
        return experienceRepository.findByPortfolioIdOrderByStartDateDesc(portfolioId).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public ExperienceResponse updateExperience(Long id, ExperienceRequest request) {
        Experience experience = experienceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Experience not found with id: " + id));

        if (!experience.getPortfolio().getId().equals(request.getPortfolioId())) {
            Portfolio newPortfolio = portfolioRepository.findById(request.getPortfolioId())
                    .orElseThrow(() -> new ResourceNotFoundException("Portfolio not found with id: " + request.getPortfolioId()));
            experience.setPortfolio(newPortfolio);
        }

        experience.setCompany(request.getCompany());
        experience.setPosition(request.getPosition());
        experience.setStartDate(request.getStartDate());
        experience.setEndDate(request.getEndDate());
        experience.setIsCurrent(request.getIsCurrent());
        experience.setDescription(request.getDescription());

        Experience updatedExperience = experienceRepository.save(experience);
        return mapToResponse(updatedExperience);
    }

    @Override
    public void deleteExperience(Long id) {
        if (!experienceRepository.existsById(id)) {
            throw new ResourceNotFoundException("Experience not found with id: " + id);
        }
        experienceRepository.deleteById(id);
    }

    private ExperienceResponse mapToResponse(Experience experience) {
        ExperienceResponse response = new ExperienceResponse();
        response.setId(experience.getId());
        response.setCompany(experience.getCompany());
        response.setPosition(experience.getPosition());
        response.setStartDate(experience.getStartDate());
        response.setEndDate(experience.getEndDate());
        response.setIsCurrent(experience.getIsCurrent());
        response.setDescription(experience.getDescription());
        response.setPortfolioId(experience.getPortfolio().getId());
        return response;
    }
}
