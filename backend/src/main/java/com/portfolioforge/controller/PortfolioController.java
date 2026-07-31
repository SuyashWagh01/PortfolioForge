package com.portfolioforge.controller;

import com.portfolioforge.dto.request.PortfolioRequest;
import com.portfolioforge.dto.response.PortfolioResponse;
import com.portfolioforge.service.interfaces.PortfolioService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/portfolios")
public class PortfolioController {

    private final PortfolioService portfolioService;

    public PortfolioController(PortfolioService portfolioService) {
        this.portfolioService = portfolioService;
    }

    @PostMapping("/user/{userId}")
    public ResponseEntity<PortfolioResponse> createPortfolio(
            @PathVariable Long userId,
            @Valid @RequestBody PortfolioRequest request) {
        PortfolioResponse createdPortfolio = portfolioService.createPortfolio(userId, request);
        return new ResponseEntity<>(createdPortfolio, HttpStatus.CREATED);
    }

    @GetMapping("/{id}")
    public ResponseEntity<PortfolioResponse> getPortfolioById(@PathVariable Long id) {
        PortfolioResponse portfolio = portfolioService.getPortfolioById(id);
        return ResponseEntity.ok(portfolio);
    }

    @GetMapping("/slug/{slug}")
    public ResponseEntity<PortfolioResponse> getPortfolioBySlug(@PathVariable String slug) {
        PortfolioResponse portfolio = portfolioService.getPortfolioBySlug(slug);
        return ResponseEntity.ok(portfolio);
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<PortfolioResponse>> getUserPortfolios(@PathVariable Long userId) {
        List<PortfolioResponse> portfolios = portfolioService.getUserPortfolios(userId);
        return ResponseEntity.ok(portfolios);
    }

    @PutMapping("/{id}")
    public ResponseEntity<PortfolioResponse> updatePortfolio(
            @PathVariable Long id,
            @Valid @RequestBody PortfolioRequest request) {
        PortfolioResponse updatedPortfolio = portfolioService.updatePortfolio(id, request);
        return ResponseEntity.ok(updatedPortfolio);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePortfolio(@PathVariable Long id) {
        portfolioService.deletePortfolio(id);
        return ResponseEntity.noContent().build();
    }
}
