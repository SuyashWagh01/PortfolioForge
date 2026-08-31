package com.portfolioforge.service.impl;

import com.portfolioforge.dto.request.EducationRequest;
import com.portfolioforge.dto.response.EducationResponse;
import com.portfolioforge.entity.Education;
import com.portfolioforge.entity.Portfolio;
import com.portfolioforge.exception.BadRequestException;
import com.portfolioforge.exception.ResourceNotFoundException;
import com.portfolioforge.repository.EducationRepository;
import com.portfolioforge.repository.PortfolioRepository;
import com.portfolioforge.service.interfaces.EducationService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class EducationServiceImpl implements EducationService {

    private final EducationRepository educationRepository;
    private final PortfolioRepository portfolioRepository;

    public EducationServiceImpl(EducationRepository educationRepository, PortfolioRepository portfolioRepository) {
        this.educationRepository = educationRepository;
        this.portfolioRepository = portfolioRepository;
    }

    @Override
    public EducationResponse addEducation(Long portfolioId, EducationRequest request, String username) {
        Portfolio portfolio = portfolioRepository.findById(portfolioId)
                .orElseThrow(() -> new ResourceNotFoundException("Portfolio not found with id: " + portfolioId));

        if (!portfolio.getUser().getUsername().equals(username)) {
            throw new BadRequestException("You don't have permission to modify this portfolio");
        }

        Education education = new Education();
        education.setInstitution(request.getInstitution());
        education.setDegree(request.getDegree());
        education.setStartDate(request.getStartDate());
        education.setEndDate(request.getEndDate());
        education.setDescription(request.getDescription());
        education.setPortfolio(portfolio);

        Education savedEducation = educationRepository.save(education);
        return mapToResponse(savedEducation);
    }

    @Override
    public List<EducationResponse> getEducationsByPortfolioId(Long portfolioId) {
        if (!portfolioRepository.existsById(portfolioId)) {
            throw new ResourceNotFoundException("Portfolio not found with id: " + portfolioId);
        }
        return educationRepository.findByPortfolioId(portfolioId).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public EducationResponse updateEducation(Long educationId, EducationRequest request, String username) {
        Education education = educationRepository.findById(educationId)
                .orElseThrow(() -> new ResourceNotFoundException("Education not found with id: " + educationId));

        if (!education.getPortfolio().getUser().getUsername().equals(username)) {
            throw new BadRequestException("You don't have permission to modify this education entry");
        }

        education.setInstitution(request.getInstitution());
        education.setDegree(request.getDegree());
        education.setStartDate(request.getStartDate());
        education.setEndDate(request.getEndDate());
        education.setDescription(request.getDescription());

        Education updatedEducation = educationRepository.save(education);
        return mapToResponse(updatedEducation);
    }

    @Override
    public void deleteEducation(Long educationId, String username) {
        Education education = educationRepository.findById(educationId)
                .orElseThrow(() -> new ResourceNotFoundException("Education not found with id: " + educationId));

        if (!education.getPortfolio().getUser().getUsername().equals(username)) {
            throw new BadRequestException("You don't have permission to modify this education entry");
        }

        educationRepository.delete(education);
    }

    private EducationResponse mapToResponse(Education education) {
        EducationResponse response = new EducationResponse();
        response.setId(education.getId());
        response.setInstitution(education.getInstitution());
        response.setDegree(education.getDegree());
        response.setStartDate(education.getStartDate());
        response.setEndDate(education.getEndDate());
        response.setDescription(education.getDescription());
        return response;
    }
}
