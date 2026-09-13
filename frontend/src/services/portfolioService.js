import api from './api';

const portfolioService = {
    createPortfolio: async (userId, portfolioData) => {
        const response = await api.post(`/portfolios/user/${userId}`, portfolioData);
        return response.data;
    },

    getPortfolioById: async (id) => {
        const response = await api.get(`/portfolios/${id}`);
        return response.data;
    },

    getPortfolioBySlug: async (slug) => {
        const response = await api.get(`/portfolios/slug/${slug}`);
        return response.data;
    },

    getUserPortfolios: async (userId) => {
        const response = await api.get(`/portfolios/user/${userId}`);
        return response.data;
    },

    updatePortfolio: async (id, portfolioData) => {
        const response = await api.put(`/portfolios/${id}`, portfolioData);
        return response.data;
    },

    deletePortfolio: async (id) => {
        const response = await api.delete(`/portfolios/${id}`);
        return response.data;
    }
};

export default portfolioService;
