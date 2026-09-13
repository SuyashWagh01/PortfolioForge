import api from './api';

const educationService = {
    addEducation: async (portfolioId, educationData) => {
        const response = await api.post(`/educations/portfolio/${portfolioId}`, educationData);
        return response.data;
    },

    getEducationsByPortfolioId: async (portfolioId) => {
        const response = await api.get(`/educations/portfolio/${portfolioId}`);
        return response.data;
    },

    updateEducation: async (id, educationData) => {
        const response = await api.put(`/educations/${id}`, educationData);
        return response.data;
    },

    deleteEducation: async (id) => {
        const response = await api.delete(`/educations/${id}`);
        return response.data;
    }
};

export default educationService;
