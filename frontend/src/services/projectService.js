import api from './api';

const projectService = {
    addProject: async (projectData) => {
        const response = await api.post(`/projects`, projectData);
        return response.data;
    },

    getProjectById: async (id) => {
        const response = await api.get(`/projects/${id}`);
        return response.data;
    },

    getProjectsByPortfolioId: async (portfolioId) => {
        const response = await api.get(`/projects/portfolio/${portfolioId}`);
        return response.data;
    },

    updateProject: async (id, projectData) => {
        const response = await api.put(`/projects/${id}`, projectData);
        return response.data;
    },

    deleteProject: async (id) => {
        const response = await api.delete(`/projects/${id}`);
        return response.data;
    }
};

export default projectService;
