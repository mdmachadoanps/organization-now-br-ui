import axios from 'axios';
import { store } from '../store/store';
import { API_CONFIG } from '../config/config';

const axiosInstance = axios.create({
    baseURL: API_CONFIG.BASE_URL,
});

axiosInstance.interceptors.request.use((config) => {
    const state = store.getState();
    const token = state.auth.auth.token;
    
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
});

axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Token expirado ou inválido
            localStorage.removeItem('userDetails');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export default axiosInstance;
