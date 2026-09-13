import api from './api';

const subscriptionService = {
    createOrder: async () => {
        const response = await api.post('/subscription/create-order');
        return response.data;
    },
    
    verifyPayment: async (verificationData) => {
        const response = await api.post('/subscription/verify', verificationData);
        return response.data;
    },

    mockUpgrade: async () => {
        const response = await api.post('/subscription/mock-upgrade');
        return response.data;
    }
};

export default subscriptionService;
