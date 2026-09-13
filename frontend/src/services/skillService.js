import api from './api';

const skillService = {
    addSkill: async (skillData) => {
        const response = await api.post(`/skills`, skillData);
        return response.data;
    },

    getSkillById: async (id) => {
        const response = await api.get(`/skills/${id}`);
        return response.data;
    },

    getSkillsByPortfolioId: async (portfolioId) => {
        const response = await api.get(`/skills/portfolio/${portfolioId}`);
        return response.data;
    },

    updateSkill: async (id, skillData) => {
        const response = await api.put(`/skills/${id}`, skillData);
        return response.data;
    },

    deleteSkill: async (id) => {
        const response = await api.delete(`/skills/${id}`);
        return response.data;
    }
};

export default skillService;
