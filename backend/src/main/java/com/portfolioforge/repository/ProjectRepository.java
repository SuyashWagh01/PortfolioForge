package com.portfolioforge.repository;

import com.portfolioforge.entity.Project;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProjectRepository extends JpaRepository<Project, Long> {

    List<Project> findByPortfolioIdOrderBySortOrderAsc(Long portfolioId);
}
