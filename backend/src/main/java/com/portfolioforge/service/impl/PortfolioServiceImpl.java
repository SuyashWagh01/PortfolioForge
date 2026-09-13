package com.portfolioforge.service.impl;

import com.portfolioforge.dto.request.PortfolioRequest;
import com.portfolioforge.dto.response.PortfolioResponse;
import com.portfolioforge.entity.Portfolio;
import com.portfolioforge.entity.User;
import com.portfolioforge.exception.BadRequestException;
import com.portfolioforge.exception.ResourceNotFoundException;
import com.portfolioforge.repository.PortfolioRepository;
import com.portfolioforge.repository.UserRepository;
import com.portfolioforge.service.interfaces.PortfolioService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class PortfolioServiceImpl implements PortfolioService {

    private final PortfolioRepository portfolioRepository;
    private final UserRepository userRepository;
    
    private static final Set<String> PREMIUM_TEMPLATES = Set.of("premium-pro", "premium-glass", "premium-3d");

    public PortfolioServiceImpl(PortfolioRepository portfolioRepository, UserRepository userRepository) {
        this.portfolioRepository = portfolioRepository;
        this.userRepository = userRepository;
    }

    @Override
    public PortfolioResponse createPortfolio(Long userId, PortfolioRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));

        if (portfolioRepository.existsBySlug(request.getSlug())) {
            throw new BadRequestException("Portfolio with this slug already exists");
        }
        
        if (PREMIUM_TEMPLATES.contains(request.getTheme()) && !user.isPremium()) {
            throw new BadRequestException("Premium subscription required for this template");
        }

        Portfolio portfolio = new Portfolio();
        portfolio.setTitle(request.getTitle());
        portfolio.setDescription(request.getDescription());
        portfolio.setSlug(request.getSlug());
        portfolio.setTheme(request.getTheme());
        portfolio.setGithubUrl(request.getGithubUrl());
        portfolio.setLeetcodeUrl(request.getLeetcodeUrl());
        portfolio.setLinkedinUrl(request.getLinkedinUrl());
        portfolio.setUser(user);

        Portfolio savedPortfolio = portfolioRepository.save(portfolio);
        return mapToResponse(savedPortfolio);
    }

    @Override
    public PortfolioResponse getPortfolioById(Long id) {
        Portfolio portfolio = portfolioRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Portfolio not found with id: " + id));
        return mapToResponse(portfolio);
    }

    @Override
    public PortfolioResponse getPortfolioBySlug(String slug) {
        Portfolio portfolio = portfolioRepository.findBySlug(slug)
                .orElseThrow(() -> new ResourceNotFoundException("Portfolio not found with slug: " + slug));
        return mapToResponse(portfolio);
    }

    @Override
    public List<PortfolioResponse> getUserPortfolios(Long userId) {
        if (!userRepository.existsById(userId)) {
            throw new ResourceNotFoundException("User not found with id: " + userId);
        }
        return portfolioRepository.findByUserId(userId).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public PortfolioResponse updatePortfolio(Long id, PortfolioRequest request) {
        Portfolio portfolio = portfolioRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Portfolio not found with id: " + id));

        // Check if slug is being updated and already exists
        if (!portfolio.getSlug().equals(request.getSlug()) && portfolioRepository.existsBySlug(request.getSlug())) {
            throw new BadRequestException("Portfolio with this slug already exists");
        }
        
        if (PREMIUM_TEMPLATES.contains(request.getTheme()) && !portfolio.getUser().isPremium()) {
            throw new BadRequestException("Premium subscription required for this template");
        }

        portfolio.setTitle(request.getTitle());
        portfolio.setDescription(request.getDescription());
        portfolio.setSlug(request.getSlug());
        portfolio.setTheme(request.getTheme());
        portfolio.setGithubUrl(request.getGithubUrl());
        portfolio.setLeetcodeUrl(request.getLeetcodeUrl());
        portfolio.setLinkedinUrl(request.getLinkedinUrl());

        Portfolio updatedPortfolio = portfolioRepository.save(portfolio);
        return mapToResponse(updatedPortfolio);
    }

    @Override
    public void deletePortfolio(Long id) {
        if (!portfolioRepository.existsById(id)) {
            throw new ResourceNotFoundException("Portfolio not found with id: " + id);
        }
        portfolioRepository.deleteById(id);
    }

    private PortfolioResponse mapToResponse(Portfolio portfolio) {
        PortfolioResponse response = new PortfolioResponse();
        response.setId(portfolio.getId());
        response.setTitle(portfolio.getTitle());
        response.setDescription(portfolio.getDescription());
        response.setSlug(portfolio.getSlug());
        response.setTheme(portfolio.getTheme());
        response.setGithubUrl(portfolio.getGithubUrl());
        response.setLeetcodeUrl(portfolio.getLeetcodeUrl());
        response.setLinkedinUrl(portfolio.getLinkedinUrl());
        response.setUserId(portfolio.getUser().getId());
        response.setCreatedAt(portfolio.getCreatedAt());
        return response;
    }
}
