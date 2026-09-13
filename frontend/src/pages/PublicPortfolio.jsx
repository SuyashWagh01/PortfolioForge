import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import portfolioService from '../services/portfolioService';
import projectService from '../services/projectService';
import experienceService from '../services/experienceService';
import skillService from '../services/skillService';
import educationService from '../services/educationService';

// Import Templates
import DefaultTemplate from '../components/templates/DefaultTemplate';
import MinimalistDarkTemplate from '../components/templates/MinimalistDarkTemplate';
import GlassmorphismTemplate from '../components/templates/GlassmorphismTemplate';

const PublicPortfolio = () => {
    const { slug } = useParams();
    const [portfolio, setPortfolio] = useState(null);
    const [projects, setProjects] = useState([]);
    const [experiences, setExperiences] = useState([]);
    const [skills, setSkills] = useState([]);
    const [educations, setEducations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchPortfolioData = async () => {
            try {
                const portfolioData = await portfolioService.getPortfolioBySlug(slug);
                setPortfolio(portfolioData);
                
                const pid = portfolioData.id;
                
                const [projData, expData, skillData, eduData] = await Promise.all([
                    projectService.getProjectsByPortfolioId(pid).catch(() => []),
                    experienceService.getExperiencesByPortfolioId(pid).catch(() => []),
                    skillService.getSkillsByPortfolioId(pid).catch(() => []),
                    educationService.getEducationsByPortfolioId(pid).catch(() => [])
                ]);

                setProjects(projData.sort((a, b) => a.sortOrder - b.sortOrder));
                setExperiences(expData.sort((a, b) => new Date(b.startDate) - new Date(a.startDate)));
                setSkills(skillData);
                setEducations(eduData.sort((a, b) => new Date(b.startDate) - new Date(a.startDate)));
                
            } catch (err) {
                console.error(err);
                setError("Portfolio not found or an error occurred.");
            } finally {
                setLoading(false);
            }
        };

        fetchPortfolioData();
    }, [slug]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
            </div>
        );
    }

    if (error || !portfolio) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 text-center px-4">
                <h2 className="text-3xl font-bold text-slate-800 mb-6">{error}</h2>
                <Link to="/" className="px-6 py-3 bg-indigo-600 text-white rounded-full font-medium hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">Return Home</Link>
            </div>
        );
    }

    const templateProps = { portfolio, projects, experiences, skills, educations };

    // Dynamic Template Rendering
    switch (portfolio.theme) {
        case 'minimalist':
            return <MinimalistDarkTemplate {...templateProps} />;
        case 'premium-glass':
            return <GlassmorphismTemplate {...templateProps} />;
        case 'default':
        case 'creative':
        case 'terminal':
        case 'premium-pro':
        case 'premium-3d':
        default:
            // Fallback to Default Template if others aren't built yet
            return <DefaultTemplate {...templateProps} />;
    }
};

export default PublicPortfolio;
