import axios from 'axios';

const api = axios.create({
    baseURL: '/api',
    timeout: 5000,
});

// Mock simulation data fetchers
export const fetchProcessorStats = async () => {
    // In a real app, this would hit the Python backend
    return null;
};

export const updateCoreFrequency = async (coreId, freq) => {
    return null;
};

export default api;
