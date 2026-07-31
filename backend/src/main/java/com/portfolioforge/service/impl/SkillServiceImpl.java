package com.portfolioforge.service.impl;

import com.portfolioforge.dto.request.SkillRequest;
import com.portfolioforge.dto.response.SkillResponse;
import com.portfolioforge.entity.Portfolio;
import com.portfolioforge.entity.Skill;
import com.portfolioforge.exception.ResourceNotFoundException;
import com.portfolioforge.repository.PortfolioRepository;
import com.portfolioforge.repository.SkillRepository;
import com.portfolioforge.service.interfaces.SkillService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class SkillServiceImpl implements SkillService {

    private final SkillRepository skillRepository;
    private final PortfolioRepository portfolioRepository;

    public SkillServiceImpl(SkillRepository skillRepository, PortfolioRepository portfolioRepository) {
        this.skillRepository = skillRepository;
        this.portfolioRepository = portfolioRepository;
    }

    @Override
    public SkillResponse addSkill(SkillRequest request) {
        Portfolio portfolio = portfolioRepository.findById(request.getPortfolioId())
                .orElseThrow(() -> new ResourceNotFoundException("Portfolio not found with id: " + request.getPortfolioId()));

        Skill skill = new Skill();
        skill.setName(request.getName());
        skill.setCategory(request.getCategory());
        skill.setProficiency(request.getProficiency());
        skill.setPortfolio(portfolio);

        Skill savedSkill = skillRepository.save(skill);
        return mapToResponse(savedSkill);
    }

    @Override
    public SkillResponse getSkillById(Long id) {
        Skill skill = skillRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Skill not found with id: " + id));
        return mapToResponse(skill);
    }

    @Override
    public List<SkillResponse> getSkillsByPortfolioId(Long portfolioId) {
        if (!portfolioRepository.existsById(portfolioId)) {
            throw new ResourceNotFoundException("Portfolio not found with id: " + portfolioId);
        }
        return skillRepository.findByPortfolioId(portfolioId).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public SkillResponse updateSkill(Long id, SkillRequest request) {
        Skill skill = skillRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Skill not found with id: " + id));

        if (!skill.getPortfolio().getId().equals(request.getPortfolioId())) {
            Portfolio newPortfolio = portfolioRepository.findById(request.getPortfolioId())
                    .orElseThrow(() -> new ResourceNotFoundException("Portfolio not found with id: " + request.getPortfolioId()));
            skill.setPortfolio(newPortfolio);
        }

        skill.setName(request.getName());
        skill.setCategory(request.getCategory());
        skill.setProficiency(request.getProficiency());

        Skill updatedSkill = skillRepository.save(skill);
        return mapToResponse(updatedSkill);
    }

    @Override
    public void deleteSkill(Long id) {
        if (!skillRepository.existsById(id)) {
            throw new ResourceNotFoundException("Skill not found with id: " + id);
        }
        skillRepository.deleteById(id);
    }

    private SkillResponse mapToResponse(Skill skill) {
        SkillResponse response = new SkillResponse();
        response.setId(skill.getId());
        response.setName(skill.getName());
        response.setCategory(skill.getCategory());
        response.setProficiency(skill.getProficiency());
        response.setPortfolioId(skill.getPortfolio().getId());
        return response;
    }
}
