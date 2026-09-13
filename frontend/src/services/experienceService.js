import api from './api';

const experienceService = {
    addExperience: async (experienceData) => {
        const response = await api.post(`/experiences`, experienceData);
        return response.data;
    },

    getExperienceById: async (id) => {
        const response = await api.get(`/experiences/${id}`);
        return response.data;
    },

    getExperiencesByPortfolioId: async (portfolioId) => {
        const response = await api.get(`/experiences/portfolio/${portfolioId}`);
        return response.data;
    },

    updateExperience: async (id, experienceData) => {
        const response = await api.put(`/experiences/${id}`, experienceData);
        return response.data;
    },

    deleteExperience: async (id) => {
        const response = await api.delete(`/experiences/${id}`);
        return response.data;
    }
};

export default experienceService;
