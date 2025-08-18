// Configuration file for API endpoints
export const API_CONFIG = {
    BASE_URL: 'http://localhost:8080/api',
    AUTH: {
        LOGIN: '/auth/login',
        REGISTER: '/auth/register',
        TEST: '/auth/test'
    },
    USERS: '/usuarios',
    ESCALAS: '/escalas',
    FUNCIONARIOS: '/funcionarios'
};

export const JWT_CONFIG = {
    EXPIRATION: 86400000, // 24 hours in milliseconds
    STORAGE_KEY: 'userDetails'
};

