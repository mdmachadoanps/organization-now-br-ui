import axios from 'axios';
import { API_CONFIG } from '../config/config';

// Função para obter o token do localStorage
const getAuthToken = () => {
    const tokenDetails = localStorage.getItem('userDetails');
    if (tokenDetails) {
        const parsed = JSON.parse(tokenDetails);
        return parsed.token;
    }
    return null;
};

// Configuração do axios com token de autenticação
const createAuthenticatedRequest = () => {
    const token = getAuthToken();
    return axios.create({
        baseURL: API_CONFIG.BASE_URL,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    });
};

// Buscar todos os clientes
export const getClientes = async () => {
    try {
        const api = createAuthenticatedRequest();
        const response = await api.get('/api/clientes');
        console.log('🔐 ClienteService - Clientes carregados:', response.data);
        return response.data;
    } catch (error) {
        console.error('🔐 ClienteService - Erro ao buscar clientes:', error);
        throw error;
    }
};

// Buscar cliente por ID
export const getClienteById = async (id) => {
    try {
        const api = createAuthenticatedRequest();
        const response = await api.get(`/api/clientes/${id}`);
        console.log('🔐 ClienteService - Cliente carregado:', response.data);
        return response.data;
    } catch (error) {
        console.error('🔐 ClienteService - Erro ao buscar cliente:', error);
        throw error;
    }
};

// Criar novo cliente
export const createCliente = async (clienteData) => {
    try {
        const api = createAuthenticatedRequest();
        const response = await api.post('/api/clientes', clienteData);
        console.log('🔐 ClienteService - Cliente criado:', response.data);
        return response.data;
    } catch (error) {
        console.error('🔐 ClienteService - Erro ao criar cliente:', error);
        throw error;
    }
};

// Atualizar cliente existente
export const updateCliente = async (id, clienteData) => {
    try {
        const api = createAuthenticatedRequest();
        const response = await api.put(`/api/clientes/${id}`, clienteData);
        console.log('🔐 ClienteService - Cliente atualizado:', response.data);
        return response.data;
    } catch (error) {
        console.error('🔐 ClienteService - Erro ao atualizar cliente:', error);
        throw error;
    }
};

// Desativar cliente (soft delete)
export const deactivateCliente = async (id) => {
    try {
        const api = createAuthenticatedRequest();
        // Como o backend não tem endpoint de desativação, vamos usar DELETE
        // Em produção, você pode implementar PATCH /api/clientes/{id}/deactivate
        const response = await api.delete(`/api/clientes/${id}`);
        console.log('🔐 ClienteService - Cliente desativado:', response.data);
        return response.data;
    } catch (error) {
        console.error('🔐 ClienteService - Erro ao desativar cliente:', error);
        throw error;
    }
};

// Buscar clientes ativos
export const getClientesAtivos = async () => {
    try {
        const api = createAuthenticatedRequest();
        const response = await api.get('/api/clientes');
        // Filtrar apenas clientes ativos no frontend
        const clientesAtivos = response.data.filter(cliente => cliente.ativo);
        console.log('🔐 ClienteService - Clientes ativos:', clientesAtivos);
        return clientesAtivos;
    } catch (error) {
        console.error('🔐 ClienteService - Erro ao buscar clientes ativos:', error);
        throw error;
    }
};

// Buscar clientes por nome ou email
export const searchClientes = async (searchTerm) => {
    try {
        const api = createAuthenticatedRequest();
        const response = await api.get('/api/clientes');
        // Filtrar no frontend por nome ou email
        const clientesFiltrados = response.data.filter(cliente => 
            cliente.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
            cliente.email.toLowerCase().includes(searchTerm.toLowerCase())
        );
        console.log('🔐 ClienteService - Clientes filtrados:', clientesFiltrados);
        return clientesFiltrados;
    } catch (error) {
        console.error('🔐 ClienteService - Erro ao buscar clientes:', error);
        throw error;
    }
}; 