package com.portfolioforge.service.interfaces;

import com.portfolioforge.dto.request.PortfolioRequest;
import com.portfolioforge.dto.response.PortfolioResponse;

import java.util.List;

public interface PortfolioService {
    PortfolioResponse createPortfolio(Long userId, PortfolioRequest request);
    PortfolioResponse getPortfolioById(Long id);
    PortfolioResponse getPortfolioBySlug(String slug);
    List<PortfolioResponse> getUserPortfolios(Long userId);
    PortfolioResponse updatePortfolio(Long id, PortfolioRequest request);
    void deletePortfolio(Long id);
}
